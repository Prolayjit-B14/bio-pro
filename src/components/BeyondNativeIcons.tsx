// Platform-native SVG icon replicas matching the exact Matiks & Chess.com dashboard icons

interface NativeIconProps {
  className?: string;
}

/* ========================================================================= */
/* MATIKS NATIVE ICONS                                                       */
/* ========================================================================= */

/** Yellow rounded-square abacus/sliders icon for Matiks Math */
export function MatiksMathIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="22" height="22" rx="5" stroke="#FACC15" strokeWidth="2.4" />
      <line x1="10.2" y1="7" x2="10.2" y2="21" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="17.8" y1="7" x2="17.8" y2="21" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="10.2" cy="11.5" r="2.7" fill="#FACC15" />
      <circle cx="17.8" cy="16.8" r="2.7" fill="#FACC15" />
    </svg>
  );
}

/** Sky-blue overlapping rounded squares icon for Matiks Memory */
export function MatiksMemoryIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="10.5" y="10.5" width="13.5" height="13.5" rx="3.2" stroke="#38BDF8" strokeWidth="2.4" />
      <rect x="4" y="4" width="13.5" height="13.5" rx="3.2" fill="#38BDF8" />
    </svg>
  );
}

/** Emerald 2x2 circles + rounded squares icon for Matiks Puzzle */
export function MatiksPuzzleIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="8.8" cy="8.8" r="4.6" fill="#22C55E" />
      <rect x="15.2" y="4.5" width="8.6" height="8.6" rx="2.4" stroke="#22C55E" strokeWidth="2.3" />
      <rect x="4.5" y="15.2" width="8.6" height="8.6" rx="2.4" stroke="#22C55E" strokeWidth="2.3" />
      <circle cx="19.5" cy="19.5" r="4.6" fill="#22C55E" />
    </svg>
  );
}

/** Hot-pink overlapping circle & square icon for Matiks Strategy */
export function MatiksStrategyIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="10.5" y="10.5" width="13.2" height="13.2" rx="3" stroke="#EC4899" strokeWidth="2.4" />
      <circle cx="10.6" cy="10.6" r="6.3" fill="#EC4899" />
    </svg>
  );
}

/** Orange-gold flame icon for Matiks Max Streak */
export function MatiksFlameIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="matiksFlameGrad" x1="14" y1="3" x2="14" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="65%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <path
        d="M15.4 3.2c.4 3.4-1.8 5.2-1.8 7.4 0 1.2.9 2.1 2 2.1 1.6 0 2.7-1.6 2.9-3.6 2.6 2 4.3 5 4.3 8.1 0 4.6-3.8 8-8.8 8-5 0-8.6-3.4-8.6-8 0-4.2 3.1-7.4 6-10.3 1.4-1.4 2.7-2.6 4-3.7Z"
        fill="url(#matiksFlameGrad)"
      />
      <path
        d="M14.2 14.5c2 1.8 3.2 3.6 3.2 5.5 0 2-1.5 3.6-3.5 3.6-2 0-3.5-1.5-3.5-3.5 0-2 1.4-3.5 3.8-5.6Z"
        fill="#FDE047"
      />
    </svg>
  );
}

/** Sky-blue boxing glove icon for Matiks Total Duels */
export function MatiksDuelsIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="6.5" y="4.5" width="14.5" height="14.5" rx="6.5" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1.2" />
      <path d="M18.5 11.2h2.2a2.3 2.3 0 0 1 0 4.6h-2.2" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="1.2" />
      <rect x="8.8" y="18.2" width="10" height="5.2" rx="1.8" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="1.2" />
      <line x1="10.2" y1="10.8" x2="15.8" y2="10.8" stroke="#EFF6FF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Bronze hexagon emblem for Matiks Bronze League */
export function MatiksBronzeHexIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="matiksBronzeGrad" x1="5" y1="4" x2="23" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6B89C" />
          <stop offset="55%" stopColor="#C1835E" />
          <stop offset="100%" stopColor="#8F5738" />
        </linearGradient>
      </defs>
      <path
        d="M14 2.8 23.6 8.4v11.2L14 25.2 4.4 19.6V8.4L14 2.8Z"
        fill="url(#matiksBronzeGrad)"
        stroke="#E5E7EB"
        strokeWidth="1.8"
      />
      <path
        d="M14 5.8 21 9.8v8.4L14 22.2 7 18.2V9.8L14 5.8Z"
        fill="none"
        stroke="#7C4326"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/** Lime-green rounded square lightning icon for Matiks Total XP */
export function MatiksXpBoltIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="22" height="22" rx="6" fill="#A3E635" />
      <path
        d="M15.4 6.8 8.6 15.2h5.1l-1.3 6 7-8.4h-5.1l1.1-6Z"
        fill="#FFFFFF"
        stroke="#171717"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Ornate golden diamond Novice (NV) crest from Matiks Game Ranking */
export function MatiksNoviceCrestIcon({ className = 'w-9 h-9' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="noviceGoldOuter" x1="22" y1="4" x2="22" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#A16207" />
        </linearGradient>
        <linearGradient id="noviceGoldInner" x1="22" y1="10" x2="22" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
      </defs>
      {/* Top golden wing-horns */}
      <path d="M13 13C11.5 9.8 12.2 6.8 14.5 5.2c-.3 2.5 1.3 4.2 4 5.2L13 13Z" fill="#EAB308" />
      <path d="M31 13c1.5-3.2.8-6.2-1.5-7.8.3 2.5-1.3 4.2-4 5.2L31 13Z" fill="#EAB308" />
      <path d="M9 17.5c-1.8-2.3-1.4-5.2.8-6.8-.1 2.2 1.2 3.8 3.6 4.7L9 17.5Z" fill="#CA8A04" />
      <path d="M35 17.5c1.8-2.3 1.4-5.2-.8-6.8.1 2.2-1.2 3.8-3.6 4.7L35 17.5Z" fill="#CA8A04" />
      {/* Outer diamond shield */}
      <path
        d="M22 6.5 36.2 21.2 22 37.8 7.8 21.2 22 6.5Z"
        fill="url(#noviceGoldOuter)"
        stroke="#FEF9C3"
        strokeWidth="1.3"
      />
      {/* Inner faceted diamond */}
      <path
        d="M22 10.6 32.2 21.2 22 33.4 11.8 21.2 22 10.6Z"
        fill="url(#noviceGoldInner)"
      />
      {/* Deep gold downward chevron */}
      <path
        d="M16.6 19.6 22 24.4l5.4-4.8v3.6L22 28l-5.4-4.8v-3.6Z"
        fill="#713F12"
      />
    </svg>
  );
}

/** Matiks category detail mini-icons (Games D-Pad, XP Bolt, Peak Flag, Win:Loss Scale) */
export function MatiksDpadIcon({ className = 'w-4 h-4' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="dpadGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#dpadGrad)" />
      <path
        d="M10.2 6.5h3.6v3.7h3.7v3.6h-3.7v3.7h-3.6v-3.7H6.5v-3.6h3.7V6.5Z"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MatiksPeakFlagIcon({ className = 'w-4 h-4' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="flagGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#flagGrad)" />
      <path
        d="M8.5 18V6.5h7.8l-1.6 3.2 1.6 3.2H8.5"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MatiksScaleIcon({ className = 'w-4 h-4' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="scaleGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#scaleGrad)" />
      <path
        d="M12 6.5v10.5M8.5 17h7M6.5 9.2h11M7.5 9.2l-1.5 3.6h3L7.5 9.2Zm9 0-1.5 3.6h3l-1.5-3.6Z"
        stroke="#1E293B"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/* ========================================================================= */
/* CHESS.COM NATIVE ICONS                                                    */
/* ========================================================================= */

/** Chess.com green stopwatch icon for Rapid */
export function ChessRapidIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="10.8" y="2.4" width="6.4" height="2.4" rx="1" fill="#81B64C" />
      <rect x="12.9" y="4.5" width="2.2" height="2.2" fill="#5D9948" />
      <path d="M21 6.8l2 1.9-1.4 1.4-2-1.9L21 6.8Z" fill="#5D9948" />
      <circle cx="14" cy="15.8" r="9.6" fill="#81B64C" stroke="#5D9948" strokeWidth="1.2" />
      <circle cx="14" cy="15.8" r="6.8" fill="#FFFFFF" />
      <path d="M14 10.6 15.8 16.2a1.8 1.8 0 1 1-3.6 0L14 10.6Z" fill="#525252" />
    </svg>
  );
}

/** Chess.com golden flying bullet icon for Bullet */
export function ChessBulletIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="chessBulletGrad" x1="10" y1="6" x2="22" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Motion trails */}
      <line x1="5" y1="22.5" x2="10.2" y2="17.3" stroke="#9CA3AF" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.8" />
      <line x1="8.8" y1="23.5" x2="12.5" y2="19.8" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6" />
      <line x1="4.5" y1="18.2" x2="7.8" y2="14.9" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.6" />
      {/* Angled bullet body */}
      <g transform="rotate(45 16 12)">
        <path
          d="M11.6 12.2C11.6 7.4 14 4.2 16 4.2c2 0 4.4 3.2 4.4 8v5.2a1.2 1.2 0 0 1-1.2 1.2h-6.4a1.2 1.2 0 0 1-1.2-1.2v-5.2Z"
          fill="url(#chessBulletGrad)"
          stroke="#B45309"
          strokeWidth="0.9"
        />
        <line x1="12" y1="15.2" x2="20" y2="15.2" stroke="#B45309" strokeWidth="1.1" />
        <path d="M14 7.5c-.6 1.5-.8 3.2-.8 5" stroke="#FEF9C3" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Chess.com golden-yellow lightning bolt for Blitz */
export function ChessBlitzIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="chessBlitzGrad" x1="14" y1="2" x2="14" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="60%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#EAB308" />
        </linearGradient>
      </defs>
      <path
        d="M16.4 3 7.2 15.2h6.2l-2 9.8 10.2-13h-6.3L16.4 3Z"
        fill="url(#chessBlitzGrad)"
        stroke="#CA8A04"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Chess.com golden sun icon for Daily */
export function ChessDailyIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="14" cy="14" r="5.6" fill="#FACC15" stroke="#EAB308" strokeWidth="1" />
      <g fill="#F59E0B">
        <path d="M14 2.5 15.6 6.4h-3.2L14 2.5Z" />
        <path d="M14 25.5 15.6 21.6h-3.2L14 25.5Z" />
        <path d="M2.5 14 6.4 12.4v3.2L2.5 14Z" />
        <path d="M25.5 14 21.6 12.4v3.2L25.5 14Z" />
        <path d="M5.9 5.9 9.7 7.4 7.4 9.7 5.9 5.9Z" />
        <path d="M22.1 22.1 18.3 20.6l2.3-2.3 1.5 3.8Z" />
        <path d="M22.1 5.9 20.6 9.7l-2.3-2.3 3.8-1.5Z" />
        <path d="M5.9 22.1 7.4 18.3l2.3 2.3-3.8 1.5Z" />
      </g>
    </svg>
  );
}

/** Chess.com tilted orange 3D puzzle piece for Puzzles */
export function ChessPuzzleIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="chessPuzzleGrad" x1="6" y1="6" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <g transform="rotate(45 14 14)">
        <path
          d="M8.5 7.5h3.2a2.3 2.3 0 1 1 4.6 0h3.2a1 1 0 0 1 1 1v3.2a2.3 2.3 0 1 0 0 4.6v3.2a1 1 0 0 1-1 1h-3.2a2.3 2.3 0 1 1-4.6 0H8.5a1 1 0 0 1-1-1v-3.2a2.3 2.3 0 1 1 0-4.6V8.5a1 1 0 0 1 1-1Z"
          fill="url(#chessPuzzleGrad)"
          stroke="#C2410C"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Chess.com white pawn inside flame aura for Streak ("4 days") */
export function ChessStreakPawnIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 2.8c2.8 3.2 7.2 7.2 7.2 13.2 0 4.5-3.2 8.2-7.2 8.2s-7.2-3.7-7.2-8.2C6.8 10 11.2 6 14 2.8Z"
        fill="#9CA3AF"
        fillOpacity="0.45"
      />
      <circle cx="14" cy="11.2" r="2.7" fill="#FFFFFF" stroke="#6B7280" strokeWidth="0.7" />
      <path
        d="M11.8 14.3h4.4l.7 4.2h1.3v1.9H9.8v-1.9h1.3l.7-4.2Z"
        fill="#FFFFFF"
        stroke="#6B7280"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Chess.com Bronze 8 tilted puzzle badge */
export function ChessBronzePuzzleBadge({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="chessBronzeGrad" x1="6" y1="6" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6B87A" />
          <stop offset="100%" stopColor="#9A6324" />
        </linearGradient>
      </defs>
      <g transform="rotate(45 14 14)">
        <path
          d="M8 7h3.3a2.2 2.2 0 1 1 5.4 0H20a1 1 0 0 1 1 1v3.3a2.2 2.2 0 1 0 0 5.4V20a1 1 0 0 1-1 1h-3.3a2.2 2.2 0 1 1-5.4 0H8a1 1 0 0 1-1-1v-3.3a2.2 2.2 0 1 1 0-5.4V8a1 1 0 0 1 1-1Z"
          fill="url(#chessBronzeGrad)"
          stroke="#784414"
          strokeWidth="1"
        />
      </g>
      <text
        x="14"
        y="17.8"
        textAnchor="middle"
        fill="#FFFFFF"
        stroke="#5C310C"
        strokeWidth="0.6"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        8
      </text>
    </svg>
  );
}

/** Chess.com glossy cyan-blue Crystal League trophy cup */
export function ChessCrystalTrophyIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="crystalCupGrad" x1="8" y1="5" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="50%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>
      {/* Cup handles */}
      <path d="M8.5 8H5.8a2.2 2.2 0 0 0 0 4.4h3.2" stroke="#0284C7" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M19.5 8h2.7a2.2 2.2 0 0 1 0 4.4H19" stroke="#0284C7" strokeWidth="2.1" strokeLinecap="round" />
      {/* Cup bowl */}
      <path
        d="M8.2 5.6h11.6v5.2c0 3.7-2.6 6.4-5.8 6.4s-5.8-2.7-5.8-6.4V5.6Z"
        fill="url(#crystalCupGrad)"
        stroke="#0369A1"
        strokeWidth="0.9"
      />
      {/* Stem + base */}
      <rect x="12.5" y="17" width="3" height="3.8" fill="#0284C7" />
      <rect x="9.2" y="20.6" width="9.6" height="2.4" rx="1.2" fill="#0369A1" />
      {/* Crystal sparkle highlight */}
      <path d="M16.2 9.4 17 11l-1.6-.4-.8 1.4-.4-1.6-1.4-.8 1.6-.4.8-1.4.4 1.6 1.4.8Z" fill="#E0F2FE" />
    </svg>
  );
}

/** Chess.com 4-Year Happy Anniversary calendar badge */
export function ChessAnniversaryAwardIcon({ className = 'w-5 h-5' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="6" width="20" height="18" rx="3.5" fill="#81B64C" stroke="#4E7837" strokeWidth="1.2" />
      <path d="M4 9.5A3.5 3.5 0 0 1 7.5 6h13A3.5 3.5 0 0 1 24 9.5v2H4v-2Z" fill="#4E7837" />
      <rect x="8.2" y="3.6" width="2.4" height="4.2" rx="1.2" fill="#E5E7EB" />
      <rect x="17.4" y="3.6" width="2.4" height="4.2" rx="1.2" fill="#E5E7EB" />
      <text
        x="14"
        y="21"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        4
      </text>
    </svg>
  );
}

/* ========================================================================= */
/* CLASH OF CLANS EXACT SCREENSHOT ICONS                                     */
/* ========================================================================= */

/** Glossy 8-pointed Clash of Clans blue XP star badge (174) */
export function CocXpStarIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cocXpOuter" x1="20" y1="3" x2="20" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="cocXpInner" x1="20" y1="7" x2="20" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0369A1" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {/* 8-pointed Clash XP star burst */}
      <path
        d="M20 3.2 24.4 9.5 31.9 8.1 30.5 15.6 36.8 20 30.5 24.4 31.9 31.9 24.4 30.5 20 36.8 15.6 30.5 8.1 31.9 9.5 24.4 3.2 20 9.5 15.6 8.1 8.1 15.6 9.5 20 3.2Z"
        fill="url(#cocXpOuter)"
        stroke="#0C4A6E"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Glossy inner facet */}
      <path
        d="M20 7.4 23.3 12.1 28.9 11.1 27.9 16.7 32.6 20 27.9 23.3 28.9 28.9 23.3 27.9 20 32.6 16.7 27.9 11.1 28.9 12.1 23.3 7.4 20 12.1 16.7 11.1 11.1 16.7 12.1 20 7.4Z"
        fill="url(#cocXpInner)"
      />
      <text
        x="20"
        y="24.2"
        textAnchor="middle"
        fill="#FFFFFF"
        stroke="#082F49"
        strokeWidth="3.2"
        paintOrder="stroke"
        fontSize="11.5"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        174
      </text>
    </svg>
  );
}

/** 3D metallic silver-platinum Clash of Clans War Star */
export function CocWarStarIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cocWarSilver" x1="10" y1="5" x2="30" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>
      {/* Main 5-pointed war star */}
      <path
        d="M20 4.2 24.7 13.7 35.2 15.2 27.6 22.6 29.4 33.1 20 28.1 10.6 33.1 12.4 22.6 4.8 15.2 15.3 13.7 20 4.2Z"
        fill="url(#cocWarSilver)"
        stroke="#475569"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* 3D faceted bevel shading */}
      <path d="M20 4.2 20 20 15.3 13.7 20 4.2Z" fill="#FFFFFF" fillOpacity="0.9" />
      <path d="M20 4.2 24.7 13.7 20 20 20 4.2Z" fill="#CBD5E1" fillOpacity="0.55" />
      <path d="M4.8 15.2 15.3 13.7 20 20 12.4 22.6 4.8 15.2Z" fill="#F8FAFC" fillOpacity="0.7" />
      <path d="M35.2 15.2 27.6 22.6 20 20 24.7 13.7 35.2 15.2Z" fill="#94A3B8" fillOpacity="0.45" />
      <path d="M20 20 29.4 33.1 20 28.1 20 20Z" fill="#64748B" fillOpacity="0.38" />
      <path d="M20 20 20 28.1 10.6 33.1 12.4 22.6 20 20Z" fill="#CBD5E1" fillOpacity="0.5" />
    </svg>
  );
}

/** Crisp vector replica of Born to Win Lv. 20 Clan Shield (purple/gold frame + flame + 20 crest) */
export function CocClanShieldIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cocShieldGold" x1="8" y1="6" x2="32" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="cocShieldBlue" x1="20" y1="11" x2="20" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="cocFlameGold" x1="20" y1="17" x2="20" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="65%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      {/* Ornate deep purple outer aura/rim */}
      <path
        d="M8 9.2 13 6.6 20 8.5 27 6.6 32 9.2v13.2c0 7.4-5.4 12.3-12 15-6.6-2.7-12-7.6-12-15V9.2Z"
        fill="#581C87"
        stroke="#3B0764"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Gold shield border */}
      <path
        d="M10.2 11 20 9.4 29.8 11v11.1c0 5.9-4.3 10-9.8 12.3-5.5-2.3-9.8-6.4-9.8-12.3V11Z"
        fill="url(#cocShieldGold)"
      />
      {/* Royal cobalt inner shield */}
      <path
        d="M12.4 12.8 20 11.5 27.6 12.8v9.1c0 4.6-3.3 7.8-7.6 9.8-4.3-2-7.6-5.2-7.6-9.8v-9.1Z"
        fill="url(#cocShieldBlue)"
      />
      {/* Central yellow-cyan flame crest */}
      <path
        d="M20 16.5c1.5 2.4 4.2 4.3 4.2 7.5 0 2.7-1.9 4.7-4.2 4.7s-4.2-2-4.2-4.7c0-1.5.7-2.9 1.6-4 .1 1.1.7 1.7 1.3 1.9-.3-1.8.3-3.7 1.3-5.4Z"
        fill="url(#cocFlameGold)"
      />
      <path
        d="M20 22.3c1 1.2 1.8 2.2 1.8 3.6 0 1.3-.8 2.2-1.8 2.2s-1.8-.9-1.8-2.2c0-1.4.8-2.4 1.8-3.6Z"
        fill="#38BDF8"
      />
      {/* Top purple-gold Lv.20 hexagonal badge */}
      <path
        d="M20 4 25.4 7v6.2L20 16.2 14.6 13.2V7L20 4Z"
        fill="#3B0764"
        stroke="#E9D5FF"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <text
        x="20"
        y="12.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.8"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        20
      </text>
    </svg>
  );
}

export function CocTownHall16Icon({ className = 'w-9 h-9' }: NativeIconProps) {
  return <img src="/assets/game-icons/coc_th16.png?v=2" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CocPekkaLeagueIcon({ className = 'w-7 h-7' }: NativeIconProps) {
  return <img src="/assets/game-icons/coc_pekka22.png" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CocPekka24Icon({ className = 'w-7 h-7' }: NativeIconProps) {
  return <img src="/assets/game-icons/coc_pekka24.png" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CocIronGearIcon({ className = 'w-7 h-7' }: NativeIconProps) {
  return <img src="/assets/game-icons/coc_iron2.png" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CocBuilderTrophyIcon({ className = 'w-9 h-9' }: NativeIconProps) {
  return <img src="/assets/game-icons/coc_bb_trophy.png?v=2" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CocCapitalGoldIcon({ className = 'w-9 h-9' }: NativeIconProps) {
  return <img src="/assets/game-icons/coc_cap_gold.png?v=2" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CocCapitalBadgeIcon({ className = 'w-7 h-7' }: NativeIconProps) {
  return <img src="/assets/game-icons/coc_cap_rep.png" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

/* ========================================================================= */
/* CLASH ROYALE CRISP VECTOR ICONS                                           */
/* ========================================================================= */

/** Clash Royale Level 7 Years Played winged purple-and-gold hexagonal badge */
export function CrYearsBadgeIcon({ className = 'w-9 h-9' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="crYearsGold" x1="20" y1="5" x2="20" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="crYearsPurple" x1="12" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="48%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#581C87" />
        </linearGradient>
        <linearGradient id="crYearsWing" x1="4" y1="12" x2="12" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>
      {/* Purple ribbon tails */}
      <path d="M12.5 26 9.5 35.8 14.2 33.4 16.5 36.2 19 28Z" fill="#7E22CE" stroke="#4C1D95" strokeWidth="1" strokeLinejoin="round" />
      <path d="M27.5 26 30.5 35.8 25.8 33.4 23.5 36.2 21 28Z" fill="#9333EA" stroke="#4C1D95" strokeWidth="1" strokeLinejoin="round" />
      {/* Left metallic silver wings */}
      <path d="M11.5 14.2 4.5 11.2 8.2 17.5 3.6 18.6 8.8 22.2 5.4 25.2 12 24.4Z" fill="url(#crYearsWing)" stroke="#64748B" strokeWidth="1" strokeLinejoin="round" />
      {/* Right metallic silver wings */}
      <path d="M28.5 14.2 35.5 11.2 31.8 17.5 36.4 18.6 31.2 22.2 34.6 25.2 28 24.4Z" fill="url(#crYearsWing)" stroke="#64748B" strokeWidth="1" strokeLinejoin="round" />
      {/* Gold hexagonal shield bezel */}
      <path
        d="M20 4.6 30.8 10.8v12.8L20 29.8 9.2 23.6V10.8L20 4.6Z"
        fill="url(#crYearsGold)"
        stroke="#78350F"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Amethyst faceted interior */}
      <path
        d="M20 7.4 28.4 12.2v10L20 27 11.6 22.2v-10L20 7.4Z"
        fill="url(#crYearsPurple)"
      />
      {/* Subtle glossy shine */}
      <path d="M20 7.4 28.4 12.2 20 17 11.6 12.2 20 7.4Z" fill="#E9D5FF" fillOpacity="0.22" />
      <circle cx="14.5" cy="18.2" r="1" fill="#F5D0FE" />
      <circle cx="25.5" cy="15.4" r="0.85" fill="#F5D0FE" />
      {/* Crisp bold white 7 */}
      <text
        x="20"
        y="22.8"
        textAnchor="middle"
        fill="#FFFFFF"
        stroke="#3B0764"
        strokeWidth="2.8"
        paintOrder="stroke"
        fontSize="14.5"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        7
      </text>
    </svg>
  );
}

/** Glossy golden Clash Royale Trophy */
export function CrTrophyIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="crTrophyGold" x1="12" y1="6" x2="28" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <path d="M12 11.5H8.5c0 4.2 1.8 7 5 7.6" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M28 11.5h3.5c0 4.2-1.8 7-5 7.6" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M11.5 8h17v8.2c0 5-3.8 8.8-8.5 8.8s-8.5-3.8-8.5-8.8V8Z"
        fill="url(#crTrophyGold)"
        stroke="#92400E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="17.6" y="25" width="4.8" height="4.8" fill="#D97706" />
      <rect x="12.5" y="29.4" width="15" height="3.8" rx="1.6" fill="#B45309" stroke="#78350F" strokeWidth="1.2" />
      <path d="M15 11.5v5.5" stroke="#FEF9C3" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.8" />
    </svg>
  );
}

/** Clash Royale Arena 13 (Rascal's Hideout) crisp forest fortress emblem */
export function CrArena13Icon({ className = 'w-9 h-9' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="arenaGrass" x1="20" y1="6" x2="20" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="50%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
        <linearGradient id="arenaWood" x1="20" y1="16" x2="20" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
      </defs>
      {/* Forest base platform */}
      <ellipse cx="20" cy="31.8" rx="14.5" ry="4.4" fill="#166534" stroke="#14532D" strokeWidth="1.3" />
      {/* Background lush treetops */}
      <circle cx="11.2" cy="18.2" r="5.6" fill="#16A34A" stroke="#14532D" strokeWidth="1.3" />
      <circle cx="28.8" cy="18.2" r="5.6" fill="#16A34A" stroke="#14532D" strokeWidth="1.3" />
      <circle cx="20" cy="11.8" r="6.2" fill="url(#arenaGrass)" stroke="#14532D" strokeWidth="1.3" />
      {/* Tree canopy highlights */}
      <circle cx="18.2" cy="9.8" r="2.1" fill="#BBF7D0" fillOpacity="0.7" />
      <circle cx="9.8" cy="16.5" r="1.6" fill="#86EFAC" fillOpacity="0.65" />
      <circle cx="27.5" cy="16.5" r="1.6" fill="#86EFAC" fillOpacity="0.65" />
      {/* Wooden Rascal Hideout fortress wall */}
      <path
        d="M11 20.5h18l1.2 10.2H9.8L11 20.5Z"
        fill="url(#arenaWood)"
        stroke="#451A03"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Battlement timber posts */}
      <rect x="11.2" y="17.8" width="3.4" height="3.2" rx="0.8" fill="#D97706" stroke="#451A03" strokeWidth="1.1" />
      <rect x="18.3" y="17.2" width="3.4" height="3.8" rx="0.8" fill="#F59E0B" stroke="#451A03" strokeWidth="1.1" />
      <rect x="25.4" y="17.8" width="3.4" height="3.2" rx="0.8" fill="#D97706" stroke="#451A03" strokeWidth="1.1" />
      {/* Stone & wood arched fortress gate */}
      <path
        d="M16.2 30.7v-5.3a3.8 3.8 0 0 1 7.6 0v5.3h-7.6Z"
        fill="#451A03"
        stroke="#FDE68A"
        strokeWidth="1.1"
      />
      {/* Warm golden torch glow inside gate */}
      <path d="M18.2 30.5v-3.4a1.8 1.8 0 0 1 3.6 0v3.4h-3.6Z" fill="#FACC15" fillOpacity="0.85" />
      {/* Foreground bushes */}
      <circle cx="8.6" cy="28.6" r="3.2" fill="#22C55E" stroke="#14532D" strokeWidth="1.2" />
      <circle cx="31.4" cy="28.6" r="3.2" fill="#22C55E" stroke="#14532D" strokeWidth="1.2" />
    </svg>
  );
}

/** Glossy golden Clash Royale Crown with royal blue diamond gem */
export function CrCrownIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="crCrownGold" x1="20" y1="8" x2="20" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="crCrownGem" x1="20" y1="18" x2="20" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="50%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
      </defs>
      {/* Golden 3-peak Clash Royale crown */}
      <path
        d="M5.5 13.5 12.8 19.2 20 9.5 27.2 19.2 34.5 13.5 31.4 30.2H8.6L5.5 13.5Z"
        fill="url(#crCrownGold)"
        stroke="#92400E"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Bottom gold crown band */}
      <rect x="8.6" y="27.2" width="22.8" height="3.6" rx="1.2" fill="#EAB308" stroke="#92400E" strokeWidth="1.3" />
      {/* Center royal blue diamond jewel */}
      <path
        d="M20 17.5 23.6 22 20 26.2 16.4 22 20 17.5Z"
        fill="url(#crCrownGem)"
        stroke="#1E3A8A"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M20 17.5 21.8 22 20 22 18.2 22 20 17.5Z" fill="#BAE6FD" fillOpacity="0.7" />
    </svg>
  );
}

/** Crisp vector replica of K.H.S A-P-J silver knight-helmet Clan Shield */
export function CrClanBadgeIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="crClanSilver" x1="10" y1="5" x2="30" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="crClanField" x1="20" y1="9" x2="20" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="crHelmGold" x1="14" y1="12" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#CA8A04" />
        </linearGradient>
      </defs>
      {/* Ornate silver-steel outer shield */}
      <path
        d="M20 4.5 31.2 8.4v12.8c0 6.8-4.7 11.7-11.2 14.3-6.5-2.6-11.2-7.5-11.2-14.3V8.4L20 4.5Z"
        fill="url(#crClanSilver)"
        stroke="#334155"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Deep navy-slate inner shield field */}
      <path
        d="M20 7.6 28.4 10.6v10.2c0 5.3-3.5 9-8.4 11.2-4.9-2.2-8.4-5.9-8.4-11.2V10.6L20 7.6Z"
        fill="url(#crClanField)"
      />
      {/* Golden knight helmet */}
      <path
        d="M14.2 19.6c0-4.2 2.4-7.2 5.8-7.2s5.8 3 5.8 7.2v6.6c0 1.4-2.4 2.8-5.8 3.2-3.4-.4-5.8-1.8-5.8-3.2v-6.6Z"
        fill="url(#crHelmGold)"
        stroke="#713F12"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Helmet vertical crest ridge */}
      <path d="M20 11.4v17.2" stroke="#FEF9C3" strokeWidth="1.4" strokeLinecap="round" />
      {/* Visor eye slit + breathing slits */}
      <path d="M15.4 19.5h9.2" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M16.8 23.2v2.4M20 22.8v3.1M23.2 23.2v2.4" stroke="#422006" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function CrPurpleTrophyIcon({ className = 'w-7 h-7' }: NativeIconProps) {
  return <img src="/assets/game-icons/cr_purple_trophy.png" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CrMergeBronzeIcon({ className = 'w-7 h-7' }: NativeIconProps) {
  return <img src="/assets/game-icons/cr_merge_bronze.png" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CrChallengeSwordIcon({ className = 'w-7 h-7' }: NativeIconProps) {
  return <img src="/assets/game-icons/cr_challenge.png" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

export function CrTournamentSwordIcon({ className = 'w-7 h-7' }: NativeIconProps) {
  return <img src="/assets/game-icons/cr_tournament.png" alt="" aria-hidden="true" className={`${className} object-contain select-none`} />;
}

/* ========================================================================= */
/* GOOGLE PLAY GAMES CRISP VECTOR ICONS                                      */
/* ========================================================================= */

/** Google Play Games emerald hexagonal Level 13 badge */
export function PlayGamesLevelIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pgLevelBg" x1="8" y1="5" x2="32" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="52%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>
      <path
        d="M20 3.8 33.4 11.6v16.8L20 36.2 6.6 28.4V11.6L20 3.8Z"
        fill="url(#pgLevelBg)"
        stroke="#064E3B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M20 6.8 30.8 13v14L20 33.2 9.2 27V13L20 6.8Z"
        fill="none"
        stroke="#A7F3D0"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13.5"
        fontWeight="900"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        13
      </text>
    </svg>
  );
}

/** Google Play Games golden Achievement Medal / Trophy icon */
export function PlayGamesTrophyIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pgTrophyGold" x1="12" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Emerald victory ribbons */}
      <path d="M14.2 25.5 11.2 35.5 16 33.2 18.6 35.8 20 27.5Z" fill="#16A34A" stroke="#14532D" strokeWidth="1" strokeLinejoin="round" />
      <path d="M25.8 25.5 28.8 35.5 24 33.2 21.4 35.8 20 27.5Z" fill="#22C55E" stroke="#14532D" strokeWidth="1" strokeLinejoin="round" />
      {/* Gold circular medal */}
      <circle cx="20" cy="17.2" r="11.2" fill="url(#pgTrophyGold)" stroke="#92400E" strokeWidth="1.5" />
      <circle cx="20" cy="17.2" r="8.2" fill="none" stroke="#FEF9C3" strokeOpacity="0.7" strokeWidth="1.1" />
      {/* Inner white-gold star */}
      <path
        d="M20 11.4 21.8 15 25.8 15.6 22.9 18.4 23.6 22.4 20 20.5 16.4 22.4 17.1 18.4 14.2 15.6 18.2 15 20 11.4Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
    </svg>
  );
}

/** Google Play Games emerald XP star-ring badge */
export function PlayGamesXpIcon({ className = 'w-8 h-8' }: NativeIconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pgXpGrad" x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="14.5" fill="url(#pgXpGrad)" stroke="#064E3B" strokeWidth="1.5" />
      <path
        d="M21.8 9.2 13.4 21.4h6.1l-1.4 9.4 8.5-12.2h-6.1l1.3-9.4Z"
        fill="#FFFFFF"
        stroke="#064E3B"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}


