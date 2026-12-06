export interface ResolvedPortfolioMedia {
  avatarUrl?: string;
  photosById: Record<string, string>;
  extraPhotos: { title: string; url: string; category: string }[];
}

const CACHE_KEY = 'prolayjit-portfolio-media-v1';
const GITHUB_USER = 'Prolayjit-B14';

interface GitTreeItem {
  path: string;
  type: string;
}

interface GitRepoItem {
  name: string;
  default_branch?: string;
  homepage?: string | null;
  description?: string | null;
}

const IMAGE_EXT_RE = /\.(jpe?g|png|webp|avif)$/i;

function normalizeKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9]+/g, '');
}

function formatPhotoTitle(filePath: string): string {
  const base = (filePath.split('/').pop() || 'Photograph').replace(/\.[^.]+$/, '');
  return base
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const KNOWN_PHOTO_MATCHERS: { id: string; keywords: string[] }[] = [
  { id: 'photo-golden-reflection', keywords: ['goldenreflection', 'golden'] },
  { id: 'photo-rivers-commute', keywords: ['theriverscommute', 'riverscommute', 'commute', 'river'] },
  { id: 'photo-calcuttas-green-lung', keywords: ['calcuttasgreenlung', 'greenlung', 'maidan', 'calcutta'] },
  { id: 'photo-light-of-goddess', keywords: ['lightofgoddess', 'goddess', 'durga'] },
  { id: 'photo-rhythm-of-waves', keywords: ['rhythmofthewaves', 'rhythmofthewave', 'waves', 'digha'] },
  { id: 'photo-light-and-shadow', keywords: ['lightandshadow', 'diwali', 'shadow'] },
];

async function fetchRepoTree(repo: string, branch: string): Promise<string[] | null> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_USER}/${encodeURIComponent(repo)}/git/trees/${encodeURIComponent(branch)}?recursive=1`
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { tree?: GitTreeItem[] };
    if (!Array.isArray(data.tree)) return null;
    return data.tree
      .filter((item) => item.type === 'blob' && IMAGE_EXT_RE.test(item.path))
      .map((item) => item.path);
  } catch {
    return null;
  }
}

function buildRawUrl(repo: string, branch: string, filePath: string): string {
  const encodedPath = filePath
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  return `https://raw.githubusercontent.com/${GITHUB_USER}/${encodeURIComponent(repo)}/${encodeURIComponent(branch)}/${encodedPath}`;
}

export async function resolveRealPortfolioMedia(): Promise<ResolvedPortfolioMedia> {
  try {
    const cached = window.sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached) as ResolvedPortfolioMedia;
      if (parsed && parsed.photosById && Object.keys(parsed.photosById).length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage errors
  }

  const result: ResolvedPortfolioMedia = {
    photosById: {},
    extraPhotos: [],
  };

  // Candidate repos to inspect in priority order
  const repoCandidates: { name: string; branch: string }[] = [
    { name: 'photography', branch: 'main' },
    { name: 'photography', branch: 'master' },
  ];

  try {
    const reposRes = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`
    );
    if (reposRes.ok) {
      const repos = (await reposRes.json()) as GitRepoItem[];
      const photoRepos = repos.filter((r) => {
        const hay = `${r.name} ${r.homepage || ''} ${r.description || ''}`.toLowerCase();
        return (
          hay.includes('photo') ||
          hay.includes('gallery') ||
          hay.includes('visual') ||
          hay.includes('camera')
        );
      });
      for (const r of photoRepos) {
        const branch = r.default_branch || 'main';
        if (!repoCandidates.some((c) => c.name.toLowerCase() === r.name.toLowerCase() && c.branch === branch)) {
          repoCandidates.push({ name: r.name, branch });
        }
      }
    }
  } catch {
    // Proceed with direct candidates
  }

  let matchedRepo = '';
  let matchedBranch = '';
  let imagePaths: string[] = [];

  for (const candidate of repoCandidates) {
    const paths = await fetchRepoTree(candidate.name, candidate.branch);
    if (paths && paths.length > 0) {
      matchedRepo = candidate.name;
      matchedBranch = candidate.branch;
      imagePaths = paths;
      break;
    }
  }

  if (matchedRepo && imagePaths.length > 0) {
    // Filter out tiny icons/favicons/og badges
    const realImages = imagePaths.filter((p) => {
      const lower = p.toLowerCase();
      return !lower.includes('favicon') && !lower.includes('icon') && !lower.includes('logo');
    });

    // 1. Find real profile portrait
    const portraitPath = realImages.find((p) => {
      const key = normalizeKey(p.split('/').pop() || '');
      return key.includes('prolayjit') || key.includes('profile') || key.includes('portrait') || key.includes('avatar');
    });
    if (portraitPath) {
      result.avatarUrl = buildRawUrl(matchedRepo, matchedBranch, portraitPath);
    }

    // 2. Match known curated portfolio photographs
    const usedPaths = new Set<string>(portraitPath ? [portraitPath] : []);
    for (const matcher of KNOWN_PHOTO_MATCHERS) {
      const found = realImages.find((p) => {
        if (usedPaths.has(p)) return false;
        const key = normalizeKey(p.split('/').pop() || '');
        return matcher.keywords.some((kw) => key.includes(kw));
      });
      if (found) {
        result.photosById[matcher.id] = buildRawUrl(matchedRepo, matchedBranch, found);
        usedPaths.add(found);
      }
    }

    // 3. Fill any unmatched known slots with remaining real photographs from the portfolio repo
    const remainingPhotos = realImages.filter((p) => !usedPaths.has(p));
    let remIdx = 0;
    for (const matcher of KNOWN_PHOTO_MATCHERS) {
      if (!result.photosById[matcher.id] && remIdx < remainingPhotos.length) {
        const nextPath = remainingPhotos[remIdx++];
        result.photosById[matcher.id] = buildRawUrl(matchedRepo, matchedBranch, nextPath);
        usedPaths.add(nextPath);
      }
    }

    // Also expose any remaining real photographs
    for (const p of remainingPhotos.slice(remIdx, remIdx + 6)) {
      result.extraPhotos.push({
        title: formatPhotoTitle(p),
        url: buildRawUrl(matchedRepo, matchedBranch, p),
        category: 'Photography',
      });
    }
  }

  // Fallback avatar to user's real GitHub avatar (never an AI-generated face)
  if (!result.avatarUrl) {
    result.avatarUrl = `https://avatars.githubusercontent.com/${GITHUB_USER}`;
  }

  try {
    if (Object.keys(result.photosById).length > 0) {
      window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(result));
    }
  } catch {
    // Ignore storage errors
  }

  return result;
}
