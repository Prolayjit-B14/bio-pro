import type { ContentBlock, SiteSettings } from '../types/platform';

export function triggerResumeDownload(settings: SiteSettings, blocks: ContentBlock[]) {
  if (settings.resumeUrl && settings.resumeUrl.startsWith('http')) {
    const a = document.createElement('a');
    a.href = settings.resumeUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
    return;
  }

  const projects = blocks.filter((b) => b.blockType === 'project' && b.status === 'published');
  const skills = blocks.filter((b) => b.blockType === 'skill' && b.status === 'published');
  const certs = blocks.filter((b) => b.blockType === 'certification' && b.status === 'published');
  const timeline = blocks.filter((b) => b.blockType === 'timeline' && b.status === 'published');

  const lines: string[] = [
    `${settings.ownerName.toUpperCase()} (${settings.handle})`,
    settings.headline,
    `Location: ${settings.location} | Email: ${settings.publicContactEmail}`,
    '',
    'PROFILE SUMMARY',
    '------------------------------------------------------------------------',
    settings.bio,
    '',
    'EDUCATION & ACADEMIC MILESTONES',
    '------------------------------------------------------------------------',
    ...timeline.map(
      (t) => `• ${t.title} (${t.meta.period || ''})\n  ${t.subtitle} ${t.meta.metric ? `— ${t.meta.metric}` : ''}\n  ${t.summary}`
    ),
    '',
    'TECHNICAL SKILLS',
    '------------------------------------------------------------------------',
    ...skills.map((s) => `• ${s.title}: ${s.tags.join(', ')} — ${s.summary}`),
    '',
    'ENGINEERING PROJECTS',
    '------------------------------------------------------------------------',
    ...projects.map(
      (p) =>
        `• ${p.title} (${p.category} | ${p.meta.year || ''})\n  Role: ${p.meta.role || 'Engineer'} | Stack: ${p.tags.join(', ')}\n  ${p.summary}${p.externalUrl ? `\n  Repo: ${p.externalUrl}` : ''}`
    ),
    '',
    'CERTIFICATIONS & RECOGNITION',
    '------------------------------------------------------------------------',
    ...certs.map((c) => `• ${c.title} — ${c.subtitle} (${c.meta.metric || c.meta.year || ''})`),
    '',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Prolayjit_Biswas_VLSI_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
