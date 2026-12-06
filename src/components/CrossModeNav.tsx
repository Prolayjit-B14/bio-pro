import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { ProfileMode } from '../types/platform';
import { getModeHref } from './TopBar';
import { ResilientImage } from './ResilientImage';

import { ModeIcon } from './Icons';

interface CrossModeNavProps {
  currentMode: ProfileMode;
}

export function CrossModeNav({ currentMode }: CrossModeNavProps) {
  const { publicModes } = usePlatform();
  const others = publicModes.filter((m) => m.id !== currentMode.id);

  if (others.length === 0) return null;

  return (
    <section
      aria-label="Explore Other Sections"
      className="mt-8 pt-5 pb-6 border-t border-neutral-200 dark:border-neutral-800"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2 className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
          Explore
        </h2>
        <Link
          to="/"
          className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-100 inline-flex items-center gap-1 transition-colors"
        >
          <span>Profile</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {others.map((mode) => (
          <Link
            key={mode.id}
            to={getModeHref(mode)}
            className="group flex items-center justify-between gap-2.5 p-2 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 dark:hover:border-neutral-500 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg overflow-hidden bg-neutral-900 dark:bg-neutral-800 shrink-0 flex items-center justify-center">
                {mode.coverImageUrl ? (
                  <ResilientImage
                    src={mode.coverImageUrl}
                    alt={mode.shortLabel}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <ModeIcon name={mode.icon} className="w-4 h-4 text-emerald-400" />
                )}
              </div>
              <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                {mode.shortLabel}
              </span>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 shrink-0 mr-1" />
          </Link>
        ))}
      </div>
    </section>
  );
}
