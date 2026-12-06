import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ContentBlock, ProfileMode, SiteSettings } from '../types/platform';
import {
  DEFAULT_CONTENT_BLOCKS,
  DEFAULT_PROFILE_MODES,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaultSeed';
import { resolveRealPortfolioMedia, type ResolvedPortfolioMedia } from '../lib/portfolioPhotos';

interface PlatformContextValue {
  modes: ProfileMode[];
  publicModes: ProfileMode[];
  blocks: ContentBlock[];
  siteSettings: SiteSettings;
  isDark: boolean;
  toggleDark: () => void;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

function sortByOrder<T extends { order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.order - b.order);
}

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('theme-dark') === '1';
    } catch {
      return false;
    }
  });

  const [portfolioMedia, setPortfolioMedia] = useState<ResolvedPortfolioMedia | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('theme-dark', isDark ? '1' : '0');
    } catch {
      // Ignore storage errors in sandboxed iframes
    }
  }, [isDark]);

  useEffect(() => {
    let active = true;
    resolveRealPortfolioMedia().then((resolved) => {
      if (active) setPortfolioMedia(resolved);
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleDark = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const value = useMemo<PlatformContextValue>(() => {
    const resolvedAvatar = portfolioMedia?.avatarUrl || DEFAULT_SITE_SETTINGS.avatarUrl;
    const photosById = portfolioMedia?.photosById || {};
    const firstRealPhoto =
      photosById['photo-golden-reflection'] || Object.values(photosById)[0];

    const siteSettings: SiteSettings = {
      ...DEFAULT_SITE_SETTINGS,
      avatarUrl: resolvedAvatar,
    };

    const modes = sortByOrder(DEFAULT_PROFILE_MODES).map((m) => ({
      ...m,
      avatarUrl: resolvedAvatar,
      coverImageUrl:
        m.id === 'visuals' && firstRealPhoto ? firstRealPhoto : m.coverImageUrl,
    }));

    const publicModes = modes.filter((m) => m.isEnabled && m.isPublished);

    const blocks = sortByOrder(DEFAULT_CONTENT_BLOCKS).map((b) => {
      if (photosById[b.id]) {
        return { ...b, imageUrl: photosById[b.id] };
      }
      if (b.id === 'feat-500px' && firstRealPhoto) {
        return { ...b, imageUrl: firstRealPhoto };
      }
      return b;
    });

    return {
      modes,
      publicModes,
      blocks,
      siteSettings,
      isDark,
      toggleDark,
    };
  }, [isDark, toggleDark, portfolioMedia]);

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
