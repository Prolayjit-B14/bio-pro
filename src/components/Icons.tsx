import {
  BookOpen,
  Briefcase,
  Camera,
  Code2,
  Compass,
  Cpu,
  Film,
  Gamepad2,
  GraduationCap,
  Heart,
  Layers,
  Share2,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  User,
  Briefcase,
  Heart,
  Camera,
  Film,
  Cpu,
  GraduationCap,
  Share2,
  Compass,
  Code2,
  BookOpen,
  Sparkles,
  Layers,
  Gamepad2,
};

export function ModeIcon({
  name,
  className = 'w-4 h-4',
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Layers;
  return <Icon className={className} aria-hidden="true" />;
}

/**
 * Authentic colorful brand logos for every social, engineering, photography,
 * anime, music, and gaming platform.
 */
export function PlatformIcon({
  platform,
  className = 'w-5 h-5',
}: {
  platform: string;
  className?: string;
}) {
  const p = (platform || '').toLowerCase().trim();

  // Instagram Reels (official uploaded logo)
  if (p.includes('reels') || p.includes('instagram-reels')) {
    return (
      <span className={`${className} inline-flex items-center justify-center overflow-hidden rounded-lg bg-white p-0.5`}>
        <img
          src="/assets/aistudio/image_5705cf22.png"
          alt="Instagram Reels"
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </span>
    );
  }

  // Instagram (official uploaded logo)
  if (p.includes('instagram')) {
    return (
      <img
        src="/assets/aistudio/image_0cb9f6ad.png"
        alt="Instagram"
        className={`${className} object-contain`}
        loading="lazy"
      />
    );
  }

  // GitHub (official uploaded logo — transparent PNG, adapts to light & dark mode)
  if (p.includes('github')) {
    return (
      <img
        src="/assets/aistudio/image_9f441659.png"
        alt="GitHub"
        className={`${className} object-contain dark:invert`}
        loading="lazy"
      />
    );
  }

  // LinkedIn (official uploaded logo)
  if (p.includes('linkedin')) {
    return (
      <img
        src="/assets/aistudio/image_52ee0efd.png"
        alt="LinkedIn"
        className={`${className} object-contain`}
        loading="lazy"
      />
    );
  }

  // YouTube Music (official #FF0000 circular music play logo)
  if (p.includes('youtube-music') || p.includes('yt-music')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#FF0000" />
        <circle cx="12" cy="12" r="6.2" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
        <polygon points="10.2 15 15.4 12 10.2 9 10.2 15" fill="#FFFFFF" />
      </svg>
    );
  }

  // YouTube (official uploaded logo)
  if (p.includes('youtube')) {
    return (
      <span className={`${className} inline-flex items-center justify-center overflow-hidden rounded-lg bg-white`}>
        <img
          src="/assets/aistudio/image_591a6a41.png"
          alt="YouTube"
          className="w-full h-full object-cover scale-[1.18]"
          loading="lazy"
        />
      </span>
    );
  }

  // Skribbl.io (official uploaded logo)
  if (p.includes('skribbl') || p.includes('scribble')) {
    return (
      <span className={`${className} inline-flex items-center justify-center overflow-hidden rounded-lg bg-white p-0.5`}>
        <img
          src="/assets/aistudio/image_03207146.png"
          alt="Skribbl.io"
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </span>
    );
  }

  // UNO (official uploaded logo)
  if (p === 'uno' || p.includes('uno')) {
    return (
      <img
        src="/assets/aistudio/image_bb8dcf2e.png"
        alt="UNO"
        className={`${className} object-contain`}
        loading="lazy"
      />
    );
  }

  // Playing Cards (official uploaded four-aces logo)
  if (p.includes('cards') || p === 'card') {
    return (
      <span className={`${className} inline-flex items-center justify-center overflow-hidden rounded-lg bg-white p-0.5`}>
        <img
          src="/assets/aistudio/image_025473d1.png"
          alt="Cards"
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </span>
    );
  }

  // Gmail / Email (official multi-color Gmail M logo)
  if (p.includes('mail')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path d="M3 7.5V18a1.5 1.5 0 0 0 1.5 1.5H6.5V11L3 7.5z" fill="#4285F4" />
        <path d="M21 7.5V18a1.5 1.5 0 0 1-1.5 1.5H17.5V11L21 7.5z" fill="#34A853" />
        <path d="M17.5 11V5.5l2.2-1.4A1.5 1.5 0 0 1 21 5.4v2.1L17.5 11z" fill="#FBBC05" />
        <path d="M6.5 11V5.5l5.5 4.2 5.5-4.2V11L12 15.2 6.5 11z" fill="#EA4335" />
        <path d="M3 5.4a1.5 1.5 0 0 1 1.3-1.3L6.5 5.5V11L3 7.5V5.4z" fill="#C5221F" />
      </svg>
    );
  }

  // 500px (official uploaded logo)
  if (p.includes('500px')) {
    return (
      <img
        src="/assets/aistudio/image_b0ee390e.png"
        alt="500px"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Flickr (official uploaded logo)
  if (p.includes('flickr')) {
    return (
      <img
        src="/assets/aistudio/image_bd693c08.png"
        alt="Flickr"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // VSCO (official uploaded logo)
  if (p.includes('vsco')) {
    return (
      <img
        src="/assets/aistudio/image_ced910b2.png"
        alt="VSCO"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Pinterest (official uploaded logo — portrait transparent canvas centered as square)
  if (p.includes('pinterest')) {
    return (
      <img
        src="/assets/aistudio/image_6ed69831.png"
        alt="Pinterest"
        className={`${className} object-cover`}
        loading="lazy"
      />
    );
  }

  // Behance (official uploaded logo)
  if (p.includes('behance')) {
    return (
      <img
        src="/assets/aistudio/image_3eac8140.png"
        alt="Behance"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Facebook (official #1877F2 blue circle with white f)
  if (p.includes('facebook')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#1877F2" />
        <path
          d="M15.4 15.1l.45-2.9H13v-1.9c0-.8.4-1.6 1.65-1.6H16V6.2s-1.2-.2-2.3-.2c-2.35 0-3.9 1.42-3.9 4v2.2H7.2v2.9h2.6V22a10.2 10.2 0 0 0 3.2 0v-6.9h2.4z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Threads (official uploaded logo — clipped cleanly to rounded square)
  if (p.includes('threads')) {
    return (
      <span className={`${className} inline-flex items-center justify-center overflow-hidden rounded-lg bg-black`}>
        <img
          src="/assets/aistudio/image_f58b06a5.png"
          alt="Threads"
          className="w-full h-full object-cover scale-[1.06]"
          loading="lazy"
        />
      </span>
    );
  }

  // X (official uploaded logo — transparent PNG, adapts to light & dark mode)
  if (p === 'x' || p.includes('twitter')) {
    return (
      <img
        src="/assets/aistudio/image_6c0d027b.png"
        alt="X"
        className={`${className} object-contain p-0.5 dark:invert`}
        loading="lazy"
      />
    );
  }

  // Hashnode (official uploaded logo)
  if (p.includes('hashnode')) {
    return (
      <img
        src="/assets/aistudio/image_7befb563.png"
        alt="Hashnode"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // DEV.to (official uploaded logo)
  if (p.includes('devto') || p.includes('dev.to')) {
    return (
      <img
        src="/assets/aistudio/image_46e6f942.png"
        alt="DEV.to"
        className={`${className} rounded-lg object-contain dark:ring-1 dark:ring-white/15`}
        loading="lazy"
      />
    );
  }

  // Medium (official three-oval mark)
  if (p.includes('medium')) {
    return (
      <svg viewBox="0 0 24 24" className={`${className} text-[#000000] dark:text-white`} fill="currentColor" aria-hidden="true">
        <ellipse cx="6.8" cy="12" rx="5.2" ry="5.3" />
        <ellipse cx="15.4" cy="12" rx="2.6" ry="5" />
        <ellipse cx="20.6" cy="12" rx="1.1" ry="4.5" />
      </svg>
    );
  }

  // Dev Community (vibrant indigo-cyan code badge)
  if (p.includes('dev community')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="devc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#devc-grad)" />
        <path
          d="M8.5 8.5L5.2 12l3.3 3.5M15.5 8.5l3.3 3.5-3.3 3.5M13.2 7.5l-2.4 9"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  // Chess.com (official uploaded logo)
  if (p.includes('chess')) {
    return (
      <img
        src="/assets/aistudio/image_f44c7943.png"
        alt="Chess.com"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Discord (official uploaded logo)
  if (p.includes('discord')) {
    return (
      <img
        src="/assets/aistudio/image_1e937876.png"
        alt="Discord"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Reddit (official uploaded logo)
  if (p.includes('reddit')) {
    return (
      <img
        src="/assets/aistudio/image_b34c372e.png"
        alt="Reddit"
        className={`${className} object-contain`}
        loading="lazy"
      />
    );
  }

  // Twitch (official uploaded logo — cropped to remove top/bottom white margins)
  if (p.includes('twitch')) {
    return (
      <span className={`${className} inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#9146FF]`}>
        <img
          src="/assets/aistudio/image_880f9248.png"
          alt="Twitch"
          className="w-full h-full object-cover scale-[1.36]"
          loading="lazy"
        />
      </span>
    );
  }

  // Spotify (official uploaded logo)
  if (p.includes('spotify') || p.includes('music')) {
    return (
      <img
        src="/assets/aistudio/image_a021ed86.png"
        alt="Spotify"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // AniList (official uploaded logo)
  if (p.includes('anilist')) {
    return (
      <img
        src="/assets/aistudio/image_997a0dde.png"
        alt="AniList"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // MyAnimeList (official uploaded square MAL logo)
  if (p.includes('myanimelist') || p.includes('anime')) {
    return (
      <img
        src="/assets/aistudio/image_dc48311e.png"
        alt="MyAnimeList"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Crunchyroll (official #F47521 orange eye-crescent mark)
  if (p.includes('crunchyroll')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#F47521" />
        <circle cx="12.8" cy="12.4" r="6" fill="#FFFFFF" />
        <circle cx="14" cy="12.2" r="4.3" fill="#F47521" />
        <circle cx="16.2" cy="11.4" r="1.4" fill="#FFFFFF" />
      </svg>
    );
  }

  // Telegram (official #26A5E4 blue circle with white paper plane)
  if (p.includes('telegram')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#26A5E4" />
        <path
          d="M17.2 7.4L5.8 11.8c-.8.3-.8.8-.1 1l2.9.9 6.7-4.2c.3-.2.6-.1.4.1l-5.4 4.9-.2 3c.3 0 .4-.1.6-.3l1.4-1.4 3 2.2c.5.3.9.1 1.1-.5l1.9-9.1c.2-.8-.3-1.2-.9-1z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Matrix (official #0DBD8B emerald [m] mark)
  if (p.includes('matrix')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#0DBD8B" />
        <path
          d="M6.8 6.5H5.5v11h1.3M17.2 6.5h1.3v11h-1.3"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M8.5 15V9.5h1.4v.9c.4-.6 1-1 1.7-1 .7 0 1.2.3 1.5 1 .5-.7 1.1-1 1.8-1 1.1 0 1.8.8 1.8 2.1V15h-1.4v-3.2c0-.7-.3-1.1-.9-1.1s-1 .4-1 1.1V15h-1.4v-3.2c0-.7-.3-1.1-.9-1.1s-1 .4-1 1.1V15H8.5z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Clash Royale (official uploaded crown shield logo — square crop centers shield)
  if (p.includes('royale')) {
    return (
      <img
        src="/assets/aistudio/image_d9ae72ca.png"
        alt="Clash Royale"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Clash of Clans (official uploaded shield & arrows logo)
  if (p.includes('clash')) {
    return (
      <img
        src="/assets/aistudio/image_84a49326.png"
        alt="Clash of Clans"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Rubik's Cube & Puzzles (real colorful 3x3 cube tiles)
  if (p.includes('cube') || p.includes('puzzle')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#111827" />
        <rect x="4" y="4" width="4.6" height="4.6" rx="0.8" fill="#EF4444" />
        <rect x="9.7" y="4" width="4.6" height="4.6" rx="0.8" fill="#FACC15" />
        <rect x="15.4" y="4" width="4.6" height="4.6" rx="0.8" fill="#3B82F6" />
        <rect x="4" y="9.7" width="4.6" height="4.6" rx="0.8" fill="#22C55E" />
        <rect x="9.7" y="9.7" width="4.6" height="4.6" rx="0.8" fill="#FFFFFF" />
        <rect x="15.4" y="9.7" width="4.6" height="4.6" rx="0.8" fill="#F97316" />
        <rect x="4" y="15.4" width="4.6" height="4.6" rx="0.8" fill="#3B82F6" />
        <rect x="9.7" y="15.4" width="4.6" height="4.6" rx="0.8" fill="#EF4444" />
        <rect x="15.4" y="15.4" width="4.6" height="4.6" rx="0.8" fill="#22C55E" />
      </svg>
    );
  }

  // Matiks (official uploaded logo)
  if (p.includes('matiks')) {
    return (
      <img
        src="/assets/aistudio/image_377549c8.png"
        alt="Matiks"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Google Play Games (official cropped transparent mark)
  if (p.includes('play-games') || p.includes('playgames')) {
    return (
      <img
        src="/assets/game-icons/play_games_logo.png"
        alt="Google Play Games"
        className={`${className} object-contain`}
        loading="lazy"
      />
    );
  }

  // Games / Steam (official deep-blue circle with white mechanical arm)
  if (p.includes('gaming') || p.includes('game')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="steam-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1B2838" />
            <stop offset="100%" stopColor="#1E4E79" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" fill="url(#steam-grad)" />
        <circle cx="15.2" cy="9.2" r="2.7" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
        <circle cx="15.2" cy="9.2" r="1.1" fill="#FFFFFF" />
        <circle cx="9.6" cy="15.4" r="2.1" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
        <path d="M13 10.7l-2.3 3M2.4 13.3l5.3 2.1" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  // Cricbuzz (official uploaded logo)
  if (p.includes('cricbuzz')) {
    return (
      <img
        src="/assets/aistudio/image_c3fbf2ec.png"
        alt="Cricbuzz"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // ESPNcricinfo (official uploaded logo)
  if (p.includes('cricinfo') || p.includes('espn')) {
    return (
      <img
        src="/assets/aistudio/image_59d7c346.png"
        alt="ESPNcricinfo"
        className={`${className} rounded-lg object-cover`}
        loading="lazy"
      />
    );
  }

  // Sports / Badminton
  if (p.includes('sports')) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#10B981" />
        <path
          d="M15.5 6.5l2 2-6.5 6.5-3.5 1.5 1.5-3.5 6.5-6.5z"
          fill="#FFFFFF"
        />
        <circle cx="8.5" cy="15.5" r="2" fill="#FDE047" />
      </svg>
    );
  }

  // IMDb (official uploaded logo)
  if (p.includes('imdb')) {
    return (
      <img
        src="/assets/aistudio/image_c8553599.png"
        alt="IMDb"
        className={`${className} rounded-lg object-contain`}
        loading="lazy"
      />
    );
  }

  // Moctale (official uploaded logo)
  if (p.includes('moctale')) {
    return (
      <img
        src="/assets/aistudio/image_63042c89.png"
        alt="Moctale"
        className={`${className} rounded-lg object-cover dark:ring-1 dark:ring-white/15`}
        loading="lazy"
      />
    );
  }

  // Portfolio Websites (Technology & Photography — clean colorful World/Globe icon)
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="world-globe-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#world-globe-grad)" />
      <ellipse cx="12" cy="12" rx="4.4" ry="9.8" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M12 2.2v19.6M2.5 9h19M2.5 15h19" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
