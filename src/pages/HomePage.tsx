import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github, QrCode } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { TopBar, getModeHref } from '../components/TopBar';
import { ProfileTabSwitcher } from '../components/ProfileTabSwitcher';
import { ResilientImage } from '../components/ResilientImage';
import { TechnicalDiagram } from '../components/TechnicalDiagram';
import { ModeIcon, PlatformIcon } from '../components/Icons';
import { InstagramEmbedCard, getInstagramEmbedInfo } from '../components/InstagramEmbedCard';
import { FiveHundredPxEmbedCard } from '../components/FiveHundredPxEmbedCard';
import { ShareQrModal } from '../components/ShareQrModal';
import { useModeSeo } from '../hooks/useModeSeo';

export function HomePage() {
  const { publicModes, blocks, siteSettings } = usePlatform();

  const [shareOpen, setShareOpen] = useState(false);

  useModeSeo({
    title: `${siteSettings.ownerName} (${siteSettings.handle})`,
    description: `${siteSettings.ownerName} (${siteSettings.handle}) — ${siteSettings.headline}.`,
    path: '/',
  });

  const publishedBlocks = useMemo(
    () => blocks.filter((b) => b.status === 'published'),
    [blocks]
  );

  const profileBlocks = useMemo(
    () => publishedBlocks.filter((b) => b.modeIds.includes('profile')),
    [publishedBlocks]
  );

  const socialIcons = useMemo(
    () => profileBlocks.filter((b) => b.blockType === 'link'),
    [profileBlocks]
  );

  const featuredVideos = useMemo(
    () => profileBlocks.filter((b) => b.blockType === 'video').slice(0, 3),
    [profileBlocks]
  );

  const featuredProjects = useMemo(
    () =>
      profileBlocks
        .filter((b) => b.blockType === 'project' || b.blockType === 'experiment')
        .slice(0, 4),
    [profileBlocks]
  );

  return (
    <div className="min-h-screen bg-[#F7F7F5] dark:bg-[#09090B] text-neutral-900 dark:text-neutral-100 flex flex-col transition-colors duration-200">
      <TopBar />

      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 pt-8 pb-14 space-y-8">
        {/* 1. PROFILE HEADER + TAB SWITCHER BELOW NAME */}
        <section className="flex flex-col items-center text-center">
          <ProfileTabSwitcher subtitle={siteSettings.headline} />

          {/* Main Colorful Brand Logo Row + QR (Icon-Only, No Text/Handle Labels) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
            {socialIcons.map((link) => (
              <a
                key={link.id}
                href={link.externalUrl}
                target={link.externalUrl.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={link.title}
                title={link.title}
                className="w-11 h-11 p-1.5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 shadow-xs flex items-center justify-center transition-all hover:-translate-y-0.5 hover:scale-105"
              >
                <PlatformIcon platform={link.meta.platform || link.title} className="w-6 h-6" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              aria-label="Share Profile QR"
              title="QR Code"
              className="w-11 h-11 rounded-2xl bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:opacity-90 shadow-xs flex items-center justify-center transition-all hover:-translate-y-0.5 hover:scale-105"
            >
              <QrCode className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* 2. THREE SECTION OVERVIEW CARDS (Beyond uses clean graphic tile, zero photography) */}
        <section className="grid grid-cols-3 gap-2 sm:gap-3">
          {publicModes.map((pillar) => (
            <Link
              key={pillar.id}
              to={getModeHref(pillar)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-900 block"
            >
              {pillar.coverImageUrl ? (
                <ResilientImage
                  src={pillar.coverImageUrl}
                  alt={pillar.shortLabel}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-slate-900 to-emerald-950 flex items-center justify-center gap-2 sm:gap-3 p-3">
                  <PlatformIcon platform="chess" className="w-6 h-6 sm:w-8 sm:h-8 shadow-sm" />
                  <PlatformIcon platform="matiks" className="w-6 h-6 sm:w-8 sm:h-8 shadow-sm" />
                  <PlatformIcon platform="clash" className="w-6 h-6 sm:w-8 sm:h-8 shadow-sm" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-2.5 sm:p-3.5 flex flex-col justify-between text-white">
                <div className="flex items-center justify-between">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-black/50 backdrop-blur-sm flex items-center justify-center">
                    <ModeIcon name={pillar.icon} className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/80 group-hover:text-white" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold leading-tight truncate">
                    {pillar.shortLabel}
                  </h2>
                  <p className="text-[11px] font-technical text-white/75 mt-0.5 truncate hidden sm:block">
                    {pillar.tagline}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </section>

        {/* 3. VISUALS — Featured Spotlights Only (Instagram Post · Instagram Reel · 500px) */}
        {featuredVideos.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                Visuals
              </h2>
              <Link
                to="/visuals"
                className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white inline-flex items-center gap-1"
              >
                <span>All</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-start">
              {featuredVideos.map((video) => {
                const igInfo = getInstagramEmbedInfo(video.externalUrl);
                if (igInfo) {
                  return (
                    <InstagramEmbedCard
                      key={video.id}
                      url={video.externalUrl}
                      title={video.title}
                    />
                  );
                }

                return (
                  <FiveHundredPxEmbedCard
                    key={video.id}
                    url={video.externalUrl}
                    profileUrl={video.demoUrl || 'https://500px.com/p/pro_lay04'}
                    fallbackTitle={video.title}
                    fallbackImageUrl={video.imageUrl}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* 5. FEATURED TECHNOLOGY BUILDS (2-col on mobile, 3-col on desktop) */}
        {featuredProjects.length > 0 && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                Technology
              </h2>
              <Link
                to="/technology"
                className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white inline-flex items-center gap-1"
              >
                <span>All</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {featuredProjects.slice(0, 4).map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col"
                >
                  <a
                    href={project.externalUrl || project.demoUrl || '/technology'}
                    target={project.externalUrl?.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="aspect-[4/3] w-full overflow-hidden bg-slate-950 block"
                  >
                    {project.imageUrl ? (
                      <ResilientImage
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <TechnicalDiagram
                        type={project.meta.diagramType || 'rtl'}
                        title={project.title}
                        accentColor="#2563EB"
                      />
                    )}
                  </a>
                  <div className="p-2.5 sm:p-3 flex items-center justify-between gap-2">
                    <h3 className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 truncate">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.externalUrl && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Demo`}
                          className="text-blue-600 dark:text-blue-400 hover:opacity-80"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 py-4 transition-colors">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="font-technical">
            {siteSettings.ownerName} · {siteSettings.handle}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            {publicModes.map((m) => (
              <Link
                key={m.id}
                to={getModeHref(m)}
                className="hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                {m.shortLabel}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      <ShareQrModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        initialSlug="profile"
      />
    </div>
  );
}
