import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { usePlatform } from '../context/PlatformContext';
import { ResilientImage } from './ResilientImage';
import { getModeHref } from './TopBar';

interface ProfileTabSwitcherProps {
  subtitle?: string;
}

export function ProfileTabSwitcher({ subtitle }: ProfileTabSwitcherProps) {
  const { publicModes, siteSettings } = usePlatform();
  const location = useLocation();
  const currentSlug = location.pathname.replace(/^\//, '').split('/')[0] || 'profile';

  return (
    <div className="flex flex-col items-center text-center">
      <Link
        to="/"
        aria-label="Back to Profile"
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-white dark:border-neutral-800 shadow-md bg-neutral-200 dark:bg-neutral-800 block transition-transform duration-200 hover:scale-[1.03]"
      >
        <ResilientImage
          src={siteSettings.avatarUrl}
          alt={siteSettings.ownerName}
          className="w-full h-full object-cover object-top"
        />
      </Link>

      <Link
        to="/"
        className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50 mt-3.5 hover:opacity-85 transition-opacity"
      >
        {siteSettings.ownerName}
      </Link>

      {subtitle && (
        <p className="text-xs font-technical text-neutral-500 dark:text-neutral-400 mt-1">
          {siteSettings.handle} · {subtitle}
        </p>
      )}

      {/* Tab Switcher directly below profile image & name (not in navbar) */}
      <nav
        aria-label="Section Tabs"
        className="mt-4 inline-flex items-center p-1 rounded-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xs"
      >
        {publicModes.map((mode) => {
          const isActive = currentSlug === mode.slug;
          return (
            <Link
              key={mode.id}
              to={getModeHref(mode)}
              className={`relative px-4 sm:px-5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
                isActive
                  ? 'text-white dark:text-neutral-950'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="profile-tab-pill"
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-full bg-neutral-950 dark:bg-neutral-100"
                />
              )}
              <span className="relative z-10">{mode.shortLabel}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
