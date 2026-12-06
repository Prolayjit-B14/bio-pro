import { useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface ShareQrModalProps {
  open: boolean;
  onClose: () => void;
  initialSlug?: string;
}

export function ShareQrModal({ open, onClose, initialSlug = 'profile' }: ShareQrModalProps) {
  const { publicModes, siteSettings } = usePlatform();
  const [selectedSlug, setSelectedSlug] = useState(initialSlug || 'profile');
  const [copied, setCopied] = useState(false);
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedSlug(initialSlug || 'profile');
  }, [initialSlug, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectedMode = publicModes.find((m) => m.slug === selectedSlug);
  const routePath = !selectedSlug || selectedSlug === 'profile' ? '/' : `/${selectedSlug}`;
  const shareUrl = `${window.location.origin}${routePath}`;
  const shareTitle = selectedMode
    ? `${siteSettings.ownerName} — ${selectedMode.shortLabel}`
    : `${siteSettings.ownerName} (${siteSettings.handle})`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    await handleCopy();
  };

  const handleDownloadSvg = () => {
    const svg = qrWrapperRef.current?.querySelector('svg');
    if (!svg) return;
    const serialized = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `prolayjit-${selectedSlug || 'profile'}-qr.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Share Profile & QR Code"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white text-neutral-900 rounded-2xl border border-neutral-200 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-technical text-neutral-500">{siteSettings.handle}</p>
            <h2 className="font-editorial text-xl font-semibold text-neutral-900 mt-0.5">
              Share & QR Code
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="p-2 text-neutral-500 hover:text-neutral-900 rounded-lg hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <select
          aria-label="Select page to share"
          value={selectedSlug}
          onChange={(e) => setSelectedSlug(e.target.value)}
          className="w-full px-3 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 mb-5 focus:outline-none focus:ring-2 focus:ring-neutral-900"
        >
          <option value="profile">Profile (/)</option>
          {publicModes.map((m) => (
            <option key={m.id} value={m.slug}>
              {m.shortLabel} (/{m.slug})
            </option>
          ))}
        </select>

        <div className="flex flex-col items-center justify-center py-6 px-4 bg-neutral-50 border border-neutral-200 rounded-xl mb-5">
          <div ref={qrWrapperRef} className="bg-white p-3.5 rounded-lg border border-neutral-200">
            <QRCodeSVG
              value={shareUrl}
              size={176}
              bgColor="#FFFFFF"
              fgColor="#111827"
              level="M"
            />
          </div>
          <p className="text-xs font-technical text-neutral-500 mt-3 text-center break-all">
            {shareUrl}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors whitespace-nowrap"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Link'}
          </button>
          <button
            type="button"
            onClick={handleNativeShare}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold border border-neutral-300 text-neutral-900 rounded-lg hover:bg-neutral-50 transition-colors whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold border border-neutral-300 text-neutral-900 rounded-lg hover:bg-neutral-50 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Save QR
          </button>
        </div>
      </div>
    </div>
  );
}
