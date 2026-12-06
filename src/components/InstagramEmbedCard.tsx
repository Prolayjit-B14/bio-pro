import { useEffect, useRef, useState } from 'react';

export interface InstagramEmbedInfo {
  embedUrl: string;
  isReel: boolean;
}

export function getInstagramEmbedInfo(url?: string): InstagramEmbedInfo | null {
  if (!url) return null;
  const match = url.match(/instagram\.com\/(p|reel)\/([A-Za-z0-9_-]+)/i);
  if (!match) return null;
  const type = match[1].toLowerCase();
  const code = match[2];
  return {
    embedUrl: `https://www.instagram.com/${type}/${code}/embed/`,
    isReel: type === 'reel',
  };
}

interface InstagramEmbedCardProps {
  url: string;
  title: string;
}

const NATIVE_WIDTH = 330;

export function InstagramEmbedCard({ url, title }: InstagramEmbedCardProps) {
  const info = getInstagramEmbedInfo(url);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(NATIVE_WIDTH);
  const [measuredHeight, setMeasuredHeight] = useState<number | null>(null);

  useEffect(() => {
    setMeasuredHeight(null);
  }, [url]);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = el.clientWidth;
      if (next > 0) setContainerWidth(next);
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Listen for Instagram's official MEASURE postMessage so the full uncropped embed
  // (profile header, full photo/reel, caption, likes, and comments) fits with zero crop.
  useEffect(() => {
    if (!info) return;

    const handleMessage = (event: MessageEvent) => {
      if (!event.origin || !event.origin.includes('instagram.com')) return;
      if (iframeRef.current && event.source !== iframeRef.current.contentWindow) return;

      let payload: Record<string, unknown> | null = null;
      if (typeof event.data === 'string') {
        try {
          payload = JSON.parse(event.data) as Record<string, unknown>;
        } catch {
          return;
        }
      } else if (event.data && typeof event.data === 'object') {
        payload = event.data as Record<string, unknown>;
      }

      if (!payload) return;
      const details = payload.details as Record<string, unknown> | undefined;
      const rawHeight = Number(details?.height ?? payload.height);
      if (!Number.isFinite(rawHeight) || rawHeight < 250) return;

      setMeasuredHeight(Math.ceil(rawHeight));
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [info?.embedUrl]);

  if (!info) return null;

  const fallbackHeight = info.isReel ? 640 : 560;
  const nativeHeight = measuredHeight ?? fallbackHeight;
  const useScale = containerWidth < NATIVE_WIDTH;
  const scale = useScale ? containerWidth / NATIVE_WIDTH : 1;
  const iframeWidth = useScale ? NATIVE_WIDTH : containerWidth;
  const visibleHeight = Math.round(nativeHeight * scale);

  return (
    <article className="break-inside-avoid rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
      <div
        ref={frameRef}
        className="relative w-full overflow-hidden bg-white transition-[height] duration-200"
        style={{ height: `${visibleHeight}px` }}
      >
        <iframe
          ref={iframeRef}
          src={info.embedUrl}
          title={title}
          scrolling="no"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          className="border-0 block"
          style={{
            width: `${iframeWidth}px`,
            height: `${nativeHeight}px`,
            transform: useScale ? `scale(${scale})` : undefined,
            transformOrigin: 'top left',
          }}
        />
      </div>
    </article>
  );
}
