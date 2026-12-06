import { useEffect } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import type { ContentBlock } from '../types/platform';
import { ResilientImage } from './ResilientImage';

interface VideoPlayerModalProps {
  video: ContentBlock | null;
  onClose: () => void;
}

function getYoutubeEmbedUrl(url: string, explicitEmbed?: string): string | null {
  if (explicitEmbed && explicitEmbed.includes('youtube.com/embed/')) {
    return explicitEmbed;
  }
  if (!url) return null;
  const watchMatch = url.match(/youtube\.com\/watch\?v=([a-zA-Z0-9_-]{6,})/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  return null;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video, onClose]);

  if (!video) return null;

  const embedUrl = getYoutubeEmbedUrl(video.externalUrl, video.meta.embedUrl);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Watch video: ${video.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#0D0F14] text-slate-100 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <div className="min-w-0">
            <p className="text-xs font-technical text-slate-400">
              {video.category}
              {video.meta.duration ? ` · ${video.meta.duration}` : ''}
              {video.meta.format ? ` · ${video.meta.format}` : ''}
            </p>
            <h3 className="text-base sm:text-lg font-semibold text-white truncate">
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black relative">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <ResilientImage
                src={video.imageUrl}
                alt={video.title}
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col items-center justify-center p-6 text-center">
                <a
                  href={video.externalUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-rose-600 text-white rounded-lg hover:bg-rose-500 transition-colors"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch on {video.meta.videoPlatform || 'External Platform'}
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">{video.summary}</p>
          {video.externalUrl && (
            <a
              href={video.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 hover:text-rose-300 whitespace-nowrap shrink-0"
            >
              Open Original
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
