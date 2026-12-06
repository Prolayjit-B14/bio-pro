import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { ContentBlock } from '../types/platform';
import { ResilientImage } from './ResilientImage';

interface PhotoLightboxProps {
  photos: ContentBlock[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length, onClose, onNavigate]);

  if (activeIndex === null || !photos[activeIndex]) return null;
  const photo = photos[activeIndex];
  const exifParts = [
    photo.meta.camera,
    photo.meta.lens,
    photo.meta.exifFocal,
    photo.meta.exifAperture,
    photo.meta.exifShutter,
    photo.meta.exifIso,
  ].filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050507]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 text-white"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo preview: ${photo.title}`}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-xs font-technical text-neutral-400">
          <span>
            {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
          {photo.meta.album && (
            <>
              <span className="mx-2">·</span>
              <span>{photo.meta.album}</span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen gallery"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-200 border border-neutral-700 rounded-lg hover:bg-neutral-800 transition-colors"
        >
          <span>Close</span>
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Image Frame */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous photograph"
            className="absolute left-0 sm:left-2 z-10 p-3 rounded-full bg-black/60 border border-white/15 text-white hover:bg-black transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="max-h-[70vh] max-w-full flex items-center justify-center overflow-hidden rounded-lg">
          <ResilientImage
            src={photo.imageUrl}
            alt={photo.title}
            className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg"
          />
        </div>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % photos.length)}
            aria-label="Next photograph"
            className="absolute right-0 sm:right-2 z-10 p-3 rounded-full bg-black/60 border border-white/15 text-white hover:bg-black transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* EXIF & Caption Footer */}
      <div
        className="max-w-4xl w-full mx-auto pt-4 border-t border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
            {photo.title}
          </h3>
          <p className="text-sm text-neutral-300 mt-1 max-w-2xl">{photo.summary || photo.subtitle}</p>
          {exifParts.length > 0 && (
            <p className="text-xs font-technical text-amber-400/90 mt-2.5">
              {exifParts.join(' · ')}
            </p>
          )}
        </div>
        <div className="flex items-center gap-4 text-xs text-neutral-400 shrink-0">
          {photo.meta.location && <span>{photo.meta.location}</span>}
          {photo.externalUrl && (
            <a
              href={photo.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:underline font-medium"
            >
              {photo.externalUrl.includes('500px.com')
                ? '500px'
                : photo.externalUrl.includes('instagram.com')
                ? 'Instagram'
                : 'Open'}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
