import { useEffect, useState } from 'react';
import { ExternalLink, Camera } from 'lucide-react';
import { PlatformIcon } from './Icons';
import { ResilientImage } from './ResilientImage';

interface FiveHundredPxMeta {
  title: string;
  author: string;
  imageUrl: string;
  fetchedAt: number;
}

interface FiveHundredPxEmbedCardProps {
  url: string;
  profileUrl?: string;
  fallbackTitle?: string;
  fallbackImageUrl?: string;
}

const CACHE_PREFIX = '500px-meta-v1:';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

function cleanTitle(raw?: string, fallback?: string): string {
  if (!raw) return fallback || '500px Featured';
  return raw
    .replace(/\s*\|\s*500px.*$/i, '')
    .replace(/\s+on\s+500px.*$/i, '')
    .replace(/\s+by\s+.+$/i, '')
    .trim() || fallback || '500px Featured';
}

export function FiveHundredPxEmbedCard({
  url,
  profileUrl = 'https://500px.com/p/pro_lay04',
  fallbackTitle = '500px Featured',
  fallbackImageUrl,
}: FiveHundredPxEmbedCardProps) {
  const [meta, setMeta] = useState<FiveHundredPxMeta | null>(() => {
    try {
      const cached = window.localStorage.getItem(`${CACHE_PREFIX}${url}`);
      if (!cached) return null;
      const parsed = JSON.parse(cached) as FiveHundredPxMeta;
      if (parsed.imageUrl && Date.now() - parsed.fetchedAt < CACHE_TTL_MS) {
        return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  });

  const [loading, setLoading] = useState<boolean>(() => !meta);
  const [imgStage, setImgStage] = useState<number>(0);

  useEffect(() => {
    setImgStage(0);
  }, [url, meta?.imageUrl]);

  useEffect(() => {
    if (meta) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    async function fetch500pxPreview() {
      try {
        const res = await fetch(
          `https://api.microlink.io/?url=${encodeURIComponent(url)}`
        );
        if (!res.ok) throw new Error('Microlink request failed');
        const json = (await res.json()) as {
          status?: string;
          data?: {
            title?: string;
            author?: string;
            image?: { url?: string } | null;
          };
        };

        const ogImage = json.data?.image?.url || '';
        const nextMeta: FiveHundredPxMeta = {
          title: cleanTitle(json.data?.title, fallbackTitle),
          author: json.data?.author || 'pro_lay04',
          imageUrl: ogImage,
          fetchedAt: Date.now(),
        };

        if (active && ogImage) {
          setMeta(nextMeta);
          try {
            window.localStorage.setItem(
              `${CACHE_PREFIX}${url}`,
              JSON.stringify(nextMeta)
            );
          } catch {
            // Ignore storage errors
          }
        }
      } catch {
        // Fallback stages handle display cleanly
      } finally {
        if (active) setLoading(false);
      }
    }

    fetch500pxPreview();
    return () => {
      active = false;
    };
  }, [url, fallbackTitle, meta]);

  // Image resolution stages:
  // 0: Live OG image from Microlink JSON (drscdn.500px.org)
  // 1: Direct Microlink embed image endpoint
  // 2: Portfolio fallback via ResilientImage
  const directEmbedImg = `https://api.microlink.io/?url=${encodeURIComponent(
    url
  )}&embed=image.url`;

  const displayTitle = meta?.title || fallbackTitle;
  const displayAuthor = meta?.author || 'pro_lay04';

  const activeDirectUrl =
    imgStage === 0 && meta?.imageUrl
      ? meta.imageUrl
      : imgStage <= 1 && !loading
      ? directEmbedImg
      : '';

  return (
    <article className="break-inside-avoid rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col">
      {/* Header matching official Instagram embed card rhythm */}
      <div className="px-3 py-2.5 border-b border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between gap-2">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 min-w-0"
        >
          <span className="w-8 h-8 rounded-full overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-white flex items-center justify-center shrink-0 p-0.5">
            <PlatformIcon platform="500px" className="w-full h-full" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 truncate leading-tight">
              {displayAuthor}
            </p>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate leading-tight">
              500px
            </p>
          </div>
        </a>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-2.5 py-1 rounded-lg bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 text-[11px] font-semibold hover:opacity-90 transition-opacity shrink-0"
        >
          View profile
        </a>
      </div>

      {/* Full uncropped 500px photograph */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block w-full bg-neutral-100 dark:bg-neutral-950 overflow-hidden"
      >
        {loading ? (
          <div className="aspect-[4/3] w-full animate-pulse bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center">
            <Camera className="w-6 h-6 text-neutral-400 dark:text-neutral-600" />
          </div>
        ) : activeDirectUrl ? (
          <img
            src={activeDirectUrl}
            alt={displayTitle}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgStage((s) => s + 1)}
            className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <ResilientImage
            src={fallbackImageUrl}
            alt={displayTitle}
            className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        )}
      </a>

      {/* Footer matching official embed card */}
      <div className="px-3 py-2.5 border-t border-neutral-200/80 dark:border-neutral-800 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 truncate">
            {displayTitle}
          </p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 mt-0.5"
          >
            <span>View more on 500px</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </article>
  );
}
