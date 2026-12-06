import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { TopBar, getModeHref } from '../components/TopBar';
import { ProfileTabSwitcher } from '../components/ProfileTabSwitcher';
import { CrossModeNav } from '../components/CrossModeNav';
import { ResilientImage } from '../components/ResilientImage';
import { TechnicalDiagram } from '../components/TechnicalDiagram';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { PlatformIcon } from '../components/Icons';
import { BeyondDirectory } from '../components/BeyondDirectory';
import { InstagramEmbedCard, getInstagramEmbedInfo } from '../components/InstagramEmbedCard';
import { FiveHundredPxEmbedCard } from '../components/FiveHundredPxEmbedCard';
import { useModeSeo } from '../hooks/useModeSeo';
import type { ContentBlock, ProfileMode } from '../types/platform';

export function ModePage() {
  const { slug } = useParams<{ slug: string }>();
  const { publicModes, blocks, siteSettings } = usePlatform();

  const mode: ProfileMode | undefined = useMemo(
    () => publicModes.find((m) => m.slug === slug),
    [publicModes, slug]
  );

  const [lightboxPhotos, setLightboxPhotos] = useState<ContentBlock[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useModeSeo({
    title: mode?.seoTitle || `${siteSettings.ownerName} (${siteSettings.handle})`,
    description: mode?.seoDescription || siteSettings.headline,
    path: mode ? getModeHref(mode) : '/',
  });

  const modeBlocks = useMemo(() => {
    if (!mode) return [];
    return blocks.filter(
      (b) => b.status === 'published' && b.modeIds.includes(mode.id)
    );
  }, [blocks, mode]);

  if (!mode) {
    return (
      <div className="min-h-screen bg-[#F7F7F5] dark:bg-[#09090B] text-neutral-900 dark:text-neutral-100 flex flex-col">
        <TopBar />
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center">
          <p className="text-xs font-technical text-neutral-500 mb-3">404</p>
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold">
            Page not found
          </h1>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-neutral-950 dark:bg-neutral-100 text-white dark:text-neutral-950 rounded-full hover:opacity-90 transition-opacity"
          >
            Profile
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </main>
      </div>
    );
  }

  const photos = modeBlocks.filter((b) => b.blockType === 'photo' || b.blockType === 'story');
  const featuredMedia = modeBlocks.filter((b) => b.blockType === 'video');
  const techItems = modeBlocks.filter(
    (b) =>
      b.blockType === 'project' ||
      b.blockType === 'experiment' ||
      b.blockType === 'tech'
  );
  const links = modeBlocks.filter((b) => b.blockType === 'link');

  const openLightbox = (list: ContentBlock[], idx: number) => {
    setLightboxPhotos(list);
    setLightboxIndex(idx);
  };

  const isTechLayout = mode.layoutType === 'technical';
  const isVisualsLayout =
    mode.layoutType === 'media' ||
    mode.layoutType === 'gallery' ||
    mode.layoutType === 'cinematic';
  const isBeyondLayout = mode.layoutType === 'hobbies';

  return (
    <div className="min-h-screen bg-[#F7F7F5] dark:bg-[#09090B] text-neutral-900 dark:text-neutral-100 flex flex-col transition-colors duration-200">
      <TopBar />

      <motion.main
        key={mode.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 pt-8 pb-8 space-y-7"
      >
        {/* CONSISTENT PROFILE HEADER + TAB SWITCHER BELOW NAME */}
        <ProfileTabSwitcher />

        {/* ================================================================= */}
        {/* TECHNOLOGY — Curated 6 Best Projects + Colorful Top Icons         */}
        {/* ================================================================= */}
        {isTechLayout && (
          <div className="space-y-6">
            {links.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={link.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.title}
                    title={link.title}
                    className="w-11 h-11 sm:w-12 sm:h-12 p-1.5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 shadow-xs flex items-center justify-center transition-all hover:-translate-y-0.5 hover:scale-105"
                  >
                    <PlatformIcon
                      platform={link.meta.platform || link.title}
                      className="w-7 h-7 sm:w-8 sm:h-8"
                    />
                  </a>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
              {techItems.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col"
                >
                  <a
                    href={item.externalUrl || item.demoUrl || '#'}
                    target={item.externalUrl?.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="aspect-[4/3] w-full overflow-hidden bg-slate-950 block"
                  >
                    {item.imageUrl ? (
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <TechnicalDiagram
                        type={item.meta.diagramType || 'rtl'}
                        title={item.title}
                        accentColor="#2563EB"
                      />
                    )}
                  </a>

                  <div className="p-2.5 sm:p-3 flex items-center justify-between gap-2">
                    <h2 className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 truncate">
                      {item.title}
                    </h2>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} GitHub`}
                          title="GitHub"
                          className="w-7 h-7 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white flex items-center justify-center transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {item.demoUrl && (
                        <a
                          href={item.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} Demo`}
                          title="Live Demo"
                          className="w-7 h-7 rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center justify-center transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* VISUALS — Top Icons + 3 Featured (500px, IG Photo, IG Reels) + 6 Best Photos */}
        {/* ================================================================= */}
        {isVisualsLayout && (
          <div className="space-y-6">
            {links.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={link.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.title}
                    title={link.title}
                    className="w-11 h-11 sm:w-12 sm:h-12 p-1.5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 shadow-xs flex items-center justify-center transition-all hover:-translate-y-0.5 hover:scale-105"
                  >
                    <PlatformIcon
                      platform={link.meta.platform || link.title}
                      className="w-7 h-7 sm:w-8 sm:h-8"
                    />
                  </a>
                ))}
              </div>
            )}

            {/* Featured: Compact 3-Column Media-Only Row */}
            {featuredMedia.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
                  <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
                    Featured
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-start">
                  {featuredMedia.map((item) => {
                    const igInfo = getInstagramEmbedInfo(item.externalUrl);
                    if (igInfo) {
                      return (
                        <InstagramEmbedCard
                          key={item.id}
                          url={item.externalUrl}
                          title={item.title}
                        />
                      );
                    }

                    return (
                      <FiveHundredPxEmbedCard
                        key={item.id}
                        url={item.externalUrl}
                        profileUrl={item.demoUrl || 'https://500px.com/p/pro_lay04'}
                        fallbackTitle={item.title}
                        fallbackImageUrl={item.imageUrl}
                      />
                    );
                  })}
                </div>
              </section>
            )}

            {/* Gallery: Compact Portfolio Masonry Grid (Pure Photographs Only) */}
            {photos.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
                  <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
                    Gallery
                  </h2>
                </div>
                <div className="columns-2 sm:columns-3 gap-2.5 sm:gap-3 space-y-2.5 sm:space-y-3">
                  {photos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => openLightbox(photos, idx)}
                      aria-label={photo.title}
                      className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                    >
                      <ResilientImage
                        src={photo.imageUrl}
                        alt={photo.title}
                        className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-white">
                        <p className="text-xs font-semibold truncate">{photo.title}</p>
                        <p className="text-[11px] font-technical text-white/75 truncate">
                          {photo.meta.location || photo.category}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* BEYOND — Personal Digital Identity Directory                      */}
        {/* ================================================================= */}
        {isBeyondLayout && <BeyondDirectory />}

        {/* Short Compact Explore Strip */}
        <CrossModeNav currentMode={mode} />
      </motion.main>

      <PhotoLightbox
        photos={lightboxPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
