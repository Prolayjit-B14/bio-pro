import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, QrCode, Sun } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { ShareQrModal } from './ShareQrModal';
import type { ProfileMode } from '../types/platform';

export function getModeHref(mode: ProfileMode): string {
  return `/${mode.slug}`;
}

export function TopBar() {
  const { siteSettings, isDark, toggleDark } = usePlatform();
  const location = useLocation();
  const [shareOpen, setShareOpen] = useState(false);

  const currentSlug = location.pathname.replace(/^\//, '').split('/')[0] || 'profile';

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#F7F7F5]/90 dark:bg-[#09090B]/90 border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="font-editorial text-base font-semibold tracking-tight text-neutral-950 dark:text-neutral-50 whitespace-nowrap shrink-0"
          >
            {siteSettings.ownerName}
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="w-8 h-8 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white flex items-center justify-center transition-colors"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setShareOpen(true)}
              aria-label="Share QR Code"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:border-neutral-900 dark:hover:border-neutral-500 transition-colors whitespace-nowrap"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </header>

      <ShareQrModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        initialSlug={currentSlug}
      />
    </>
  );
}
