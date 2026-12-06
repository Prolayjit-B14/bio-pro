import { useEffect, useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { PlatformIcon } from './Icons';
import {
  MatiksMathIcon,
  MatiksMemoryIcon,
  MatiksPuzzleIcon,
  MatiksStrategyIcon,
  MatiksFlameIcon,
  MatiksDuelsIcon,
  MatiksBronzeHexIcon,
  MatiksXpBoltIcon,
  MatiksNoviceCrestIcon,
  MatiksDpadIcon,
  MatiksPeakFlagIcon,
  MatiksScaleIcon,
  ChessRapidIcon,
  ChessBulletIcon,
  ChessBlitzIcon,
  ChessDailyIcon,
  ChessPuzzleIcon,
  ChessStreakPawnIcon,
  ChessBronzePuzzleBadge,
  ChessCrystalTrophyIcon,
  ChessAnniversaryAwardIcon,
  CocXpStarIcon,
  CocWarStarIcon,
  CocClanShieldIcon,
  CocTownHall16Icon,
  CocPekkaLeagueIcon,
  CocPekka24Icon,
  CocBuilderTrophyIcon,
  CocCapitalGoldIcon,
  CocCapitalBadgeIcon,
  CrYearsBadgeIcon,
  CrCrownIcon,
  CrArena13Icon,
  CrClanBadgeIcon,
  PlayGamesLevelIcon,
  PlayGamesTrophyIcon,
  PlayGamesXpIcon,
} from './BeyondNativeIcons';

interface ChessProfileState {
  username: string;
  league: string;
  rapid: { current: number; best: number; win: number; loss: number; draw: number };
  bullet: { current: number; best: number; win: number; loss: number; draw: number };
  blitz: { current: number; best: number; win: number; loss: number; draw: number };
  daily: { current: number; win: number; loss: number; draw: number };
  puzzleCurrent: number;
  puzzlePeak: number;
}

type MatiksKey = 'math' | 'memory' | 'puzzle' | 'strategy';
type ChessFormatKey = 'rapid' | 'bullet' | 'blitz' | 'daily' | 'puzzles';
type CocTabKey = 'home' | 'builder' | 'capital';

interface MatiksDomainInfo {
  key: MatiksKey;
  label: string;
  rating: number;
  gamesPlayed: number;
  xpGained: number;
  peakRating: number;
  winLoss: string;
  ringColors: string[];
  activeTab: string;
  subGames: { name: string; score: string; barColor: string }[];
}

const INITIAL_CHESS: ChessProfileState = {
  username: 'pro_layO4',
  league: 'Crystal',
  rapid: { current: 245, best: 494, win: 60, loss: 96, draw: 24 },
  bullet: { current: 208, best: 252, win: 66, loss: 63, draw: 2 },
  blitz: { current: 125, best: 289, win: 7, loss: 15, draw: 3 },
  daily: { current: 490, win: 0, loss: 4, draw: 0 },
  puzzleCurrent: 1140,
  puzzlePeak: 1167,
};

const MATIKS_DOMAINS: MatiksDomainInfo[] = [
  {
    key: 'math',
    label: 'Math',
    rating: 1072,
    gamesPlayed: 14,
    xpGained: 160,
    peakRating: 1099,
    winLoss: '12 : 2',
    ringColors: ['#FEF08A', '#FACC15', '#A16207'],
    activeTab: 'border-b-2 border-amber-400 bg-amber-50/50 dark:bg-amber-950/20',
    subGames: [
      { name: 'Fastest Fingers', score: '1108', barColor: 'bg-yellow-300' },
      { name: 'Sprint Duel', score: '1099', barColor: 'bg-amber-400' },
      { name: 'Ability Duel', score: '998', barColor: 'bg-amber-600' },
      { name: 'Flash Anzan', score: '300', barColor: 'bg-neutral-400 dark:bg-neutral-600' },
    ],
  },
  {
    key: 'memory',
    label: 'Memory',
    rating: 1030,
    gamesPlayed: 6,
    xpGained: 50,
    peakRating: 1035,
    winLoss: '4 : 2',
    ringColors: ['#7DD3FC', '#0284C7'],
    activeTab: 'border-b-2 border-sky-400 bg-sky-50/50 dark:bg-sky-950/20',
    subGames: [
      { name: 'Mind Snap', score: '1065', barColor: 'bg-sky-300 dark:bg-sky-400' },
      { name: 'Pin Ball Recall', score: '991', barColor: 'bg-sky-600' },
    ],
  },
  {
    key: 'puzzle',
    label: 'Puzzle',
    rating: 1014,
    gamesPlayed: 6,
    xpGained: 100,
    peakRating: 1014,
    winLoss: '5 : 1',
    ringColors: ['#BBF7D0', '#4ADE80', '#16A34A', '#166534'],
    activeTab: 'border-b-2 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20',
    subGames: [
      { name: 'Cross Math', score: '1036', barColor: 'bg-emerald-200 dark:bg-emerald-300' },
      { name: 'Sudoku', score: '1021', barColor: 'bg-emerald-400' },
      { name: 'Math Maze', score: '1016', barColor: 'bg-emerald-600' },
      { name: 'Ken Ken', score: '981', barColor: 'bg-emerald-800 dark:bg-emerald-700' },
    ],
  },
  {
    key: 'strategy',
    label: 'Strategy',
    rating: 925,
    gamesPlayed: 23,
    xpGained: 340,
    peakRating: 1038,
    winLoss: '11 : 12',
    ringColors: ['#F472B6', '#EC4899', '#9D174D'],
    activeTab: 'border-b-2 border-pink-500 bg-pink-50/50 dark:bg-pink-950/20',
    subGames: [
      { name: 'Peak Rating', score: '1038', barColor: 'bg-pink-400' },
      { name: 'Current Rating', score: '925', barColor: 'bg-pink-600' },
    ],
  },
];

function MatiksDomainIcon({ domain, className = 'w-7 h-7' }: { domain: MatiksKey; className?: string }) {
  switch (domain) {
    case 'math':
      return <MatiksMathIcon className={className} />;
    case 'memory':
      return <MatiksMemoryIcon className={className} />;
    case 'puzzle':
      return <MatiksPuzzleIcon className={className} />;
    case 'strategy':
      return <MatiksStrategyIcon className={className} />;
  }
}

function MatiksSegmentedRing({ domain }: { domain: MatiksDomainInfo }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const count = domain.ringColors.length;
  const segmentLength = circumference / count;

  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
        {domain.ringColors.map((color, idx) => (
          <circle
            key={color + idx}
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeDasharray={`${segmentLength - 2} ${circumference - segmentLength + 2}`}
            strokeDashoffset={-idx * segmentLength}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-base sm:text-lg font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-none">
          {domain.rating}
        </span>
        <span className="text-[9px] font-semibold tracking-wider uppercase text-neutral-500 dark:text-neutral-400 mt-0.5">
          {domain.label}
        </span>
      </div>
    </div>
  );
}

export function BeyondDirectory() {
  const [chess, setChess] = useState<ChessProfileState>(INITIAL_CHESS);
  const [activeMatiks, setActiveMatiks] = useState<MatiksKey>('math');
  const [activeChessFormat, setActiveChessFormat] = useState<ChessFormatKey>('rapid');
  const [activeCocTab, setActiveCocTab] = useState<CocTabKey>('home');
  const [matiksOpen, setMatiksOpen] = useState(false);
  const [chessOpen, setChessOpen] = useState(false);
  const [cocOpen, setCocOpen] = useState(false);
  const [crOpen, setCrOpen] = useState(false);
  const [playGamesOpen, setPlayGamesOpen] = useState(false);

  useEffect(() => {
    let active = true;

    async function hydrateLiveProfiles() {
      try {
        const [profileRes, statsRes] = await Promise.all([
          fetch('https://api.chess.com/pub/player/pro_layo4'),
          fetch('https://api.chess.com/pub/player/pro_layo4/stats'),
        ]);
        if (active && profileRes.ok && statsRes.ok) {
          const profile = await profileRes.json();
          const stats = await statsRes.json();
          setChess((prev) => ({
            username: 'pro_layO4',
            league: profile.league || prev.league,
            rapid: {
              current: stats.chess_rapid?.last?.rating ?? prev.rapid.current,
              best: stats.chess_rapid?.best?.rating ?? prev.rapid.best,
              win: stats.chess_rapid?.record?.win ?? prev.rapid.win,
              loss: stats.chess_rapid?.record?.loss ?? prev.rapid.loss,
              draw: stats.chess_rapid?.record?.draw ?? prev.rapid.draw,
            },
            bullet: {
              current: stats.chess_bullet?.last?.rating ?? prev.bullet.current,
              best: stats.chess_bullet?.best?.rating ?? prev.bullet.best,
              win: stats.chess_bullet?.record?.win ?? prev.bullet.win,
              loss: stats.chess_bullet?.record?.loss ?? prev.bullet.loss,
              draw: stats.chess_bullet?.record?.draw ?? prev.bullet.draw,
            },
            blitz: {
              current: stats.chess_blitz?.last?.rating ?? prev.blitz.current,
              best: stats.chess_blitz?.best?.rating ?? prev.blitz.best,
              win: stats.chess_blitz?.record?.win ?? prev.blitz.win,
              loss: stats.chess_blitz?.record?.loss ?? prev.blitz.loss,
              draw: stats.chess_blitz?.record?.draw ?? prev.blitz.draw,
            },
            daily: {
              current: stats.chess_daily?.last?.rating ?? prev.daily.current,
              win: stats.chess_daily?.record?.win ?? prev.daily.win,
              loss: stats.chess_daily?.record?.loss ?? prev.daily.loss,
              draw: stats.chess_daily?.record?.draw ?? prev.daily.draw,
            },
            puzzleCurrent: prev.puzzleCurrent,
            puzzlePeak: stats.tactics?.highest?.rating ?? prev.puzzlePeak,
          }));
        }
      } catch {
        // Keep verified baseline stats
      }
    }

    hydrateLiveProfiles();
    return () => {
      active = false;
    };
  }, []);

  const totalWins = chess.rapid.win + chess.bullet.win + chess.blitz.win + chess.daily.win;
  const totalDraws = chess.rapid.draw + chess.bullet.draw + chess.blitz.draw + chess.daily.draw;
  const totalLosses = chess.rapid.loss + chess.bullet.loss + chess.blitz.loss + chess.daily.loss;
  const totalGames = Math.max(totalWins + totalDraws + totalLosses, 1);
  const winPct = (totalWins / totalGames) * 100;
  const drawPct = (totalDraws / totalGames) * 100;
  const lossPct = (totalLosses / totalGames) * 100;

  const selectedMatiks = MATIKS_DOMAINS.find((d) => d.key === activeMatiks) ?? MATIKS_DOMAINS[0];

  return (
    <div className="space-y-8">
      {/* ================================================================= */}
      {/* 1. GAMES & COMPETITIVE PROFILES                                   */}
      {/* ================================================================= */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
            Games
          </h2>
        </div>

        {/* --- MATIKS --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          {/* Clean Header: Prominent Logo + Handle + Novice Crest + Compact Profile Link + Dropdown Arrow */}
          <div
            className={`px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3 ${
              matiksOpen ? 'border-b border-neutral-200/80 dark:border-neutral-800' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setMatiksOpen((v) => !v)}
              aria-expanded={matiksOpen}
              aria-controls="matiks-details-panel"
              className="flex-1 flex items-center gap-3 min-w-0 text-left cursor-pointer"
            >
              <PlatformIcon platform="matiks" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Matiks
                </h3>
              </div>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://app.matiks.org/profile/pro_lay04?referred_by=pro_lay04"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Matiks profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>

              <button
                type="button"
                onClick={() => setMatiksOpen((v) => !v)}
                aria-expanded={matiksOpen}
                aria-controls="matiks-details-panel"
                aria-label={matiksOpen ? 'Hide Matiks details' : 'Show Matiks details'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    matiksOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {matiksOpen && (
            <div id="matiks-details-panel">
          {/* 6-Stat Overview Grid (Novice Rank · Bronze League · Streak · Duels · Total XP · Playing Since) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-neutral-200/80 dark:bg-neutral-800 border-b border-neutral-200/80 dark:border-neutral-800">
            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm sm:text-base font-bold font-technical text-amber-600 dark:text-amber-400 leading-tight">
                  Novice
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Rank
                </p>
              </div>
              <MatiksNoviceCrestIcon className="w-7 h-7 shrink-0" />
            </div>

            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm sm:text-base font-bold font-technical text-amber-800 dark:text-amber-300 leading-tight">
                  BRONZE
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  League
                </p>
              </div>
              <MatiksBronzeHexIcon className="w-7 h-7 shrink-0" />
            </div>

            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-orange-600 dark:text-orange-400 leading-tight">
                  4
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Max Streak
                </p>
              </div>
              <MatiksFlameIcon className="w-7 h-7 shrink-0" />
            </div>

            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                  51
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Duels
                </p>
              </div>
              <MatiksDuelsIcon className="w-7 h-7 shrink-0" />
            </div>

            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                  950
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Total XP
                </p>
              </div>
              <MatiksXpBoltIcon className="w-7 h-7 shrink-0" />
            </div>

            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                  2026
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Playing Since
                </p>
              </div>
              <Calendar className="w-5 h-5 text-neutral-500 dark:text-neutral-400 shrink-0" />
            </div>
          </div>

          {/* Single-Row 4 Interactive Category Tabs (Centered & Airy on Mobile + Desktop) */}
          <div
            className="grid grid-cols-4 divide-x divide-neutral-200/80 dark:divide-neutral-800 border-b border-neutral-200/80 dark:border-neutral-800"
            role="tablist"
            aria-label="Matiks categories"
          >
            {MATIKS_DOMAINS.map((domain) => {
              const isSelected = domain.key === selectedMatiks.key;
              return (
                <button
                  key={domain.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveMatiks(domain.key)}
                  className={`flex flex-col items-center justify-center text-center px-1.5 py-3 sm:px-3 sm:py-3.5 transition-colors cursor-pointer min-w-0 ${
                    isSelected
                      ? domain.activeTab
                      : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/40 border-b-2 border-transparent'
                  }`}
                >
                  <MatiksDomainIcon domain={domain.key} className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
                  <span className="text-sm sm:text-lg font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 mt-1.5 leading-none">
                    {domain.rating}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-medium text-neutral-500 dark:text-neutral-400 mt-1 leading-none">
                    {domain.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Breakdown: Ring + Sub-Game Scores + Compact 2x2 Stats */}
          <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-neutral-200/80 dark:divide-neutral-800">
            <div className="md:col-span-7 p-4 sm:px-5 flex items-center gap-4 sm:gap-5">
              <MatiksSegmentedRing domain={selectedMatiks} />
              <div className="flex-1 min-w-0 space-y-1.5">
                {selectedMatiks.subGames.map((sg) => (
                  <div key={sg.name} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-1 h-3.5 rounded-full shrink-0 ${sg.barColor}`} />
                      <span className="text-neutral-700 dark:text-neutral-300 font-medium truncate">
                        {sg.name}
                      </span>
                    </div>
                    <span className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 shrink-0">
                      {sg.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 grid grid-cols-2 gap-px bg-neutral-200/80 dark:bg-neutral-800">
              <div className="bg-white dark:bg-neutral-900 px-3.5 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                    {selectedMatiks.gamesPlayed}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Games
                  </p>
                </div>
                <MatiksDpadIcon className="w-6 h-6 shrink-0" />
              </div>

              <div className="bg-white dark:bg-neutral-900 px-3.5 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                    {selectedMatiks.xpGained}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    XP
                  </p>
                </div>
                <MatiksXpBoltIcon className="w-6 h-6 shrink-0" />
              </div>

              <div className="bg-white dark:bg-neutral-900 px-3.5 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                    {selectedMatiks.peakRating}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Peak
                  </p>
                </div>
                <MatiksPeakFlagIcon className="w-6 h-6 shrink-0" />
              </div>

              <div className="bg-white dark:bg-neutral-900 px-3.5 py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                    {selectedMatiks.winLoss}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    W : L
                  </p>
                </div>
                <MatiksScaleIcon className="w-6 h-6 shrink-0" />
              </div>
            </div>
          </div>
            </div>
          )}
        </article>

        {/* --- CHESS.COM (Official Logo Only — No Profile Avatar) --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          {/* Clean Header: Prominent Chess.com Logo + Username + Compact Open Link + Dropdown Arrow */}
          <div
            className={`px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3 ${
              chessOpen ? 'border-b border-neutral-200/80 dark:border-neutral-800' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setChessOpen((v) => !v)}
              aria-expanded={chessOpen}
              aria-controls="chess-details-panel"
              className="flex-1 flex items-center gap-3 min-w-0 text-left cursor-pointer"
            >
              <PlatformIcon platform="chess" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Chess.com
                </h3>
              </div>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://www.chess.com/member/pro_layO4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Chess.com profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors shrink-0"
              >
                <span>Open</span>
              </a>

              <button
                type="button"
                onClick={() => setChessOpen((v) => !v)}
                aria-expanded={chessOpen}
                aria-controls="chess-details-panel"
                aria-label={chessOpen ? 'Hide Chess.com details' : 'Show Chess.com details'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    chessOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {chessOpen && (
            <div id="chess-details-panel">
          {/* Native Profile Badges Row: 4 days · Bronze 8 · Crystal · 4 Years */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-neutral-200/80 dark:bg-neutral-800 border-b border-neutral-200/80 dark:border-neutral-800">
            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                  4 days
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Streak
                </p>
              </div>
              <ChessStreakPawnIcon className="w-7 h-7 shrink-0" />
            </div>

            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold font-technical text-amber-800 dark:text-amber-300 leading-tight">
                  Bronze 8
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Puzzles
                </p>
              </div>
              <ChessBronzePuzzleBadge className="w-7 h-7 shrink-0" />
            </div>

            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold font-technical text-sky-600 dark:text-sky-400 leading-tight">
                  {chess.league}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  League
                </p>
              </div>
              <ChessCrystalTrophyIcon className="w-7 h-7 shrink-0" />
            </div>

            <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold font-technical text-emerald-700 dark:text-emerald-400 leading-tight">
                  4 Years
                </p>
                <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Since 2022
                </p>
              </div>
              <ChessAnniversaryAwardIcon className="w-7 h-7 shrink-0" />
            </div>
          </div>

          {/* Single-Row 5-Format Selector (Symmetrical on Mobile + Desktop) */}
          <div
            className="grid grid-cols-5 divide-x divide-neutral-200/80 dark:divide-neutral-800 border-b border-neutral-200/80 dark:border-neutral-800"
            role="tablist"
            aria-label="Chess.com formats"
          >
            {(
              [
                {
                  key: 'rapid' as ChessFormatKey,
                  label: 'Rapid',
                  rating: chess.rapid.current,
                  icon: <ChessRapidIcon className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />,
                  activeClass: 'border-b-2 border-[#81B64C] bg-emerald-50/40 dark:bg-emerald-950/20',
                },
                {
                  key: 'bullet' as ChessFormatKey,
                  label: 'Bullet',
                  rating: chess.bullet.current,
                  icon: <ChessBulletIcon className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />,
                  activeClass: 'border-b-2 border-amber-400 bg-amber-50/40 dark:bg-amber-950/20',
                },
                {
                  key: 'blitz' as ChessFormatKey,
                  label: 'Blitz',
                  rating: chess.blitz.current,
                  icon: <ChessBlitzIcon className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />,
                  activeClass: 'border-b-2 border-yellow-400 bg-yellow-50/40 dark:bg-yellow-950/20',
                },
                {
                  key: 'daily' as ChessFormatKey,
                  label: 'Daily',
                  rating: chess.daily.current,
                  icon: <ChessDailyIcon className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />,
                  activeClass: 'border-b-2 border-amber-500 bg-amber-50/40 dark:bg-amber-950/20',
                },
                {
                  key: 'puzzles' as ChessFormatKey,
                  label: 'Puzzles',
                  rating: chess.puzzleCurrent,
                  icon: <ChessPuzzleIcon className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />,
                  activeClass: 'border-b-2 border-orange-500 bg-orange-50/40 dark:bg-orange-950/20',
                },
              ] as const
            ).map((fmt) => {
              const isSelected = activeChessFormat === fmt.key;
              return (
                <button
                  key={fmt.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveChessFormat(fmt.key)}
                  className={`flex flex-col items-center justify-center text-center px-1 py-3 sm:px-3 sm:py-3.5 transition-colors cursor-pointer min-w-0 ${
                    isSelected
                      ? fmt.activeClass
                      : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/40 border-b-2 border-transparent'
                  }`}
                >
                  {fmt.icon}
                  <span className="text-sm sm:text-lg font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 mt-1.5 leading-none">
                    {fmt.rating}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-medium text-neutral-500 dark:text-neutral-400 mt-1 leading-none">
                    {fmt.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Compact Active Format 2-Cell Grid (Peak · Record) */}
          <div className="border-b border-neutral-200/80 dark:border-neutral-800">
            {activeChessFormat !== 'puzzles' ? (
              (() => {
                const formatStats =
                  activeChessFormat === 'rapid'
                    ? { peak: String(chess.rapid.best), ...chess.rapid }
                    : activeChessFormat === 'bullet'
                    ? { peak: String(chess.bullet.best), ...chess.bullet }
                    : activeChessFormat === 'blitz'
                    ? { peak: String(chess.blitz.best), ...chess.blitz }
                    : { peak: '—', ...chess.daily };

                return (
                  <dl className="grid grid-cols-2 gap-px bg-neutral-200/80 dark:bg-neutral-800 text-xs">
                    <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-5">
                      <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Peak
                      </dt>
                      <dd className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                        {formatStats.peak}
                      </dd>
                    </div>
                    <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-5">
                      <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Record
                      </dt>
                      <dd className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                        <span className="text-emerald-600 dark:text-emerald-400">{formatStats.win}W</span>
                        <span className="text-neutral-400 dark:text-neutral-600 mx-1">·</span>
                        <span>{formatStats.draw}D</span>
                        <span className="text-neutral-400 dark:text-neutral-600 mx-1">·</span>
                        <span className="text-rose-600 dark:text-rose-400">{formatStats.loss}L</span>
                      </dd>
                    </div>
                  </dl>
                );
              })()
            ) : (
              <dl className="grid grid-cols-2 gap-px bg-neutral-200/80 dark:bg-neutral-800 text-xs">
                <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-5">
                  <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Peak
                  </dt>
                  <dd className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                    {chess.puzzlePeak}
                  </dd>
                </div>
                <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-5">
                  <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Record
                  </dt>
                  <dd className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                    <span className="text-emerald-600 dark:text-emerald-400">293✓</span>
                    <span className="text-neutral-400 dark:text-neutral-600 mx-1">·</span>
                    <span className="text-rose-600 dark:text-rose-400">84✗</span>
                  </dd>
                </div>
              </dl>
            )}
          </div>

          {/* Compact Overall W/D/L Bar */}
          <div className="px-4 py-2.5 sm:px-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-technical tabular-nums text-neutral-600 dark:text-neutral-400">
              <span>{totalGames} Games</span>
              <div className="flex items-center gap-3">
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">{totalWins}W</span>
                <span className="text-neutral-500 dark:text-neutral-400">{totalDraws}D</span>
                <span className="text-rose-600 dark:text-rose-400 font-medium">{totalLosses}L</span>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full overflow-hidden flex bg-neutral-200 dark:bg-neutral-800">
              <div className="bg-emerald-500 h-full" style={{ width: `${winPct}%` }} />
              <div className="bg-neutral-400 dark:bg-neutral-500 h-full" style={{ width: `${drawPct}%` }} />
              <div className="bg-rose-500 h-full" style={{ width: `${lossPct}%` }} />
            </div>
          </div>
            </div>
          )}
        </article>

        {/* --- CLASH OF CLANS (Collapsible, Verified In-Game Stats) --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div
            className={`px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3 ${
              cocOpen ? 'border-b border-neutral-200/80 dark:border-neutral-800' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setCocOpen((v) => !v)}
              aria-expanded={cocOpen}
              aria-controls="coc-details-panel"
              className="flex-1 flex items-center gap-3 min-w-0 text-left cursor-pointer"
            >
              <PlatformIcon platform="clash" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Clash of Clans
                </h3>
                <p className="text-xs font-technical text-neutral-500 dark:text-neutral-400 truncate">
                  #LUQL2JUV0
                </p>
              </div>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://link.clashofclans.com/en?action=OpenPlayerProfile&tag=LUQL2JUV0"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Clash of Clans profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>

              <button
                type="button"
                onClick={() => setCocOpen((v) => !v)}
                aria-expanded={cocOpen}
                aria-controls="coc-details-panel"
                aria-label={cocOpen ? 'Hide Clash of Clans details' : 'Show Clash of Clans details'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    cocOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {cocOpen && (
            <div id="coc-details-panel">
              {/* 4-Stat Overview Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-neutral-200/80 dark:bg-neutral-800 border-b border-neutral-200/80 dark:border-neutral-800">
                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-sky-600 dark:text-sky-400 leading-tight">
                      174
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      XP Level
                    </p>
                  </div>
                  <CocXpStarIcon className="w-8 h-8 shrink-0" />
                </div>

                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                      293
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      War Stars
                    </p>
                  </div>
                  <CocWarStarIcon className="w-8 h-8 shrink-0" />
                </div>

                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-neutral-950 dark:text-neutral-50 leading-tight truncate">
                      Born to Win
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Clan · Member
                    </p>
                  </div>
                  <CocClanShieldIcon className="w-8 h-8 shrink-0" />
                </div>

                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical text-emerald-700 dark:text-emerald-400 leading-tight">
                      6 Years
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Since 2020
                    </p>
                  </div>
                  <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                </div>
              </div>

              {/* 3-Mode Interactive Tabs (Home Village · Builder Base · Clan Capital) */}
              <div
                className="grid grid-cols-3 divide-x divide-neutral-200/80 dark:divide-neutral-800 border-b border-neutral-200/80 dark:border-neutral-800"
                role="tablist"
                aria-label="Clash of Clans villages"
              >
                {(
                  [
                    {
                      key: 'home' as CocTabKey,
                      label: 'Home Village',
                      value: 'TH 16',
                      icon: <CocTownHall16Icon className="w-9 h-9 shrink-0" />,
                      activeClass: 'border-b-2 border-purple-500 bg-purple-50/40 dark:bg-purple-950/20',
                    },
                    {
                      key: 'builder' as CocTabKey,
                      label: 'Builder Base',
                      value: '2,975',
                      icon: <CocBuilderTrophyIcon className="w-9 h-9 shrink-0" />,
                      activeClass: 'border-b-2 border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20',
                    },
                    {
                      key: 'capital' as CocTabKey,
                      label: 'Clan Capital',
                      value: '814,313',
                      icon: <CocCapitalGoldIcon className="w-9 h-9 shrink-0" />,
                      activeClass: 'border-b-2 border-amber-500 bg-amber-50/40 dark:bg-amber-950/20',
                    },
                  ] as const
                ).map((tab) => {
                  const isSelected = activeCocTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveCocTab(tab.key)}
                      className={`flex flex-col items-center justify-center text-center px-2 py-3 sm:px-3 sm:py-3.5 transition-colors cursor-pointer min-w-0 ${
                        isSelected
                          ? tab.activeClass
                          : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/40 border-b-2 border-transparent'
                      }`}
                    >
                      {tab.icon}
                      <span className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 mt-1.5 leading-none">
                        {tab.value}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-medium text-neutral-500 dark:text-neutral-400 mt-1 leading-none truncate max-w-full">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Village Detail Grid */}
              {activeCocTab === 'home' && (
                <dl className="grid grid-cols-2 gap-px bg-neutral-200/80 dark:bg-neutral-800 text-xs">
                  <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-5 flex items-center justify-between gap-2">
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Current League
                      </dt>
                      <dd className="font-technical font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                        P.E.K.K.A 22
                      </dd>
                    </div>
                    <CocPekkaLeagueIcon className="w-8 h-8 shrink-0" />
                  </div>
                  <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-5 flex items-center justify-between gap-2">
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Max League
                      </dt>
                      <dd className="font-technical font-semibold text-purple-600 dark:text-purple-400 mt-0.5">
                        P.E.K.K.A 24
                      </dd>
                    </div>
                    <CocPekka24Icon className="w-8 h-8 shrink-0" />
                  </div>
                </dl>
              )}

              {activeCocTab === 'builder' && (
                <dl className="grid grid-cols-3 gap-px bg-neutral-200/80 dark:bg-neutral-800 text-xs">
                  <div className="bg-white dark:bg-neutral-900 px-2.5 py-2.5 sm:px-5 min-w-0">
                    <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      League
                    </dt>
                    <dd className="font-technical font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5 truncate">
                      Iron League II
                    </dd>
                  </div>
                  <div className="bg-white dark:bg-neutral-900 px-2.5 py-2.5 sm:px-5 min-w-0">
                    <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Best
                    </dt>
                    <dd className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                      3,056
                    </dd>
                  </div>
                  <div className="bg-white dark:bg-neutral-900 px-2.5 py-2.5 sm:px-5 min-w-0">
                    <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Wins
                    </dt>
                    <dd className="font-technical tabular-nums font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                      521
                    </dd>
                  </div>
                </dl>
              )}

              {activeCocTab === 'capital' && (
                <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-5 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Reputation Level
                    </p>
                    <p className="font-technical tabular-nums font-semibold text-amber-600 dark:text-amber-400 mt-0.5">
                      Level 63
                    </p>
                  </div>
                  <CocCapitalBadgeIcon className="w-6 h-6 shrink-0" />
                </div>
              )}
            </div>
          )}
        </article>

        {/* --- CLASH ROYALE (Collapsible, Verified In-Game Stats) --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div
            className={`px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3 ${
              crOpen ? 'border-b border-neutral-200/80 dark:border-neutral-800' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setCrOpen((v) => !v)}
              aria-expanded={crOpen}
              aria-controls="cr-details-panel"
              className="flex-1 flex items-center gap-3 min-w-0 text-left cursor-pointer"
            >
              <PlatformIcon platform="clash-royale" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Clash Royale
                </h3>
                <p className="text-xs font-technical text-neutral-500 dark:text-neutral-400 truncate">
                  #YY29PJVQY
                </p>
              </div>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://royaleapi.com/player/YY29PJVQY"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Clash Royale profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>

              <button
                type="button"
                onClick={() => setCrOpen((v) => !v)}
                aria-expanded={crOpen}
                aria-controls="cr-details-panel"
                aria-label={crOpen ? 'Hide Clash Royale details' : 'Show Clash Royale details'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    crOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {crOpen && (
            <div id="cr-details-panel">
              {/* Top 4 Overview Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-neutral-200/80 dark:bg-neutral-800 border-b border-neutral-200/80 dark:border-neutral-800">
                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-amber-600 dark:text-amber-400 leading-tight">
                      4,208
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Arena 13
                    </p>
                  </div>
                  <CrArena13Icon className="w-9 h-9 shrink-0" />
                </div>

                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                      437
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Wins
                    </p>
                  </div>
                  <CrCrownIcon className="w-8 h-8 shrink-0" />
                </div>

                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical text-purple-600 dark:text-purple-400 leading-tight">
                      7 Years
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Since 2019
                    </p>
                  </div>
                  <CrYearsBadgeIcon className="w-9 h-9 shrink-0" />
                </div>

                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-neutral-950 dark:text-neutral-50 leading-tight truncate">
                      K.H.S A-P-J
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Clan · Member
                    </p>
                  </div>
                  <CrClanBadgeIcon className="w-8 h-8 shrink-0" />
                </div>
              </div>

              {/* Unified Clash Royale Stats Grid */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-neutral-200/80 dark:bg-neutral-800 text-xs">
                <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-4">
                  <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Legacy Best
                  </dt>
                  <dd className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                    4,486
                  </dd>
                </div>

                <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-4">
                  <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    3-Crown Wins
                  </dt>
                  <dd className="font-technical tabular-nums font-semibold text-amber-600 dark:text-amber-400 mt-0.5">
                    457
                  </dd>
                </div>

                <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-4">
                  <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Cards Found
                  </dt>
                  <dd className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                    101 / 123
                  </dd>
                </div>

                <div className="bg-white dark:bg-neutral-900 px-3.5 py-2.5 sm:px-4">
                  <dt className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Tournaments
                  </dt>
                  <dd className="font-technical tabular-nums font-semibold text-neutral-950 dark:text-neutral-50 mt-0.5">
                    11 Wins
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </article>

        {/* --- SKRIBBL.IO --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="skribbl" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Skribbl.io
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://skribbl.io/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Skribbl.io"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- GOOGLE PLAY GAMES --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div
            className={`px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3 ${
              playGamesOpen ? 'border-b border-neutral-200/80 dark:border-neutral-800' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setPlayGamesOpen((v) => !v)}
              aria-expanded={playGamesOpen}
              aria-controls="play-games-details-panel"
              className="flex-1 flex items-center gap-3 min-w-0 text-left cursor-pointer"
            >
              <PlatformIcon platform="play-games" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Google Play Games
                </h3>
              </div>
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://play.google.com/store/games"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Google Play Games"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>

              <button
                type="button"
                onClick={() => setPlayGamesOpen((v) => !v)}
                aria-expanded={playGamesOpen}
                aria-controls="play-games-details-panel"
                aria-label={playGamesOpen ? 'Hide Google Play Games details' : 'Show Google Play Games details'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    playGamesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {playGamesOpen && (
            <div id="play-games-details-panel">
              {/* 3-Stat Overview Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-neutral-200/80 dark:bg-neutral-800">
                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-emerald-600 dark:text-emerald-400 leading-tight">
                      Level 13
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Gamer Level
                    </p>
                  </div>
                  <PlayGamesLevelIcon className="w-8 h-8 shrink-0" />
                </div>

                <div className="bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                      103
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Achievements
                    </p>
                  </div>
                  <PlayGamesTrophyIcon className="w-8 h-8 shrink-0" />
                </div>

                <div className="col-span-2 sm:col-span-1 bg-neutral-50/70 dark:bg-neutral-950/40 px-3.5 py-2.5 sm:px-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm sm:text-base font-bold font-technical tabular-nums text-neutral-950 dark:text-neutral-50 leading-tight">
                      11,000 XP
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      To Level 14
                    </p>
                  </div>
                  <PlayGamesXpIcon className="w-8 h-8 shrink-0" />
                </div>
              </div>
            </div>
          )}
        </article>
      </section>

      {/* ================================================================= */}
      {/* 2. ANIME                                                          */}
      {/* ================================================================= */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
            Anime
          </h2>
        </div>

        {/* --- ANILIST --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="anilist" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  AniList
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://anilist.co/user/prolay04/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open AniList profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- MYANIMELIST --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="myanimelist" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  MyAnimeList
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://myanimelist.net/profile/pro_lay04"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open MyAnimeList profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- CRUNCHYROLL --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="crunchyroll" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Crunchyroll
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://www.crunchyroll.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Crunchyroll"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* ================================================================= */}
      {/* 3. ENTERTAINMENT                                                  */}
      {/* ================================================================= */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
            Entertainment
          </h2>
        </div>

        {/* --- MOCTALE --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="moctale" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Moctale
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://www.moctale.in/u/pro_lay04"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Moctale profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- IMDB --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="imdb" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  IMDb
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://www.imdb.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open IMDb"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* ================================================================= */}
      {/* 4. SPORTS                                                         */}
      {/* ================================================================= */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
            Sports
          </h2>
        </div>

        {/* --- CRICBUZZ --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="cricbuzz" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Cricbuzz
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://www.cricbuzz.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Cricbuzz"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- ESPNCRICINFO --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="espncricinfo" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  ESPNcricinfo
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://www.espncricinfo.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open ESPNcricinfo"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* ================================================================= */}
      {/* 5. MUSIC                                                          */}
      {/* ================================================================= */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
            Music
          </h2>
        </div>

        {/* --- SPOTIFY --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="spotify" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Spotify
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://open.spotify.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Spotify"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- YOUTUBE MUSIC --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="youtube-music" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  YouTube Music
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://music.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open YouTube Music"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* ================================================================= */}
      {/* 6. COMMUNITY                                                      */}
      {/* ================================================================= */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
            Community
          </h2>
        </div>

        {/* --- DISCORD --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="discord" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Discord
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://discord.com/users/961821542193442896"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Discord profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- REDDIT --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="reddit" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Reddit
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://www.reddit.com/user/ProgramUnlikely4773/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Reddit profile"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- TWITCH --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="twitch" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Twitch
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://www.twitch.tv/pro_layo4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Twitch channel"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>

        {/* --- TELEGRAM --- */}
        <article className="rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 overflow-hidden">
          <div className="px-4 py-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PlatformIcon platform="telegram" className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-neutral-950 dark:text-neutral-50 leading-tight">
                  Telegram
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <a
                href="https://t.me/pro_lay04"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Telegram"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Open</span>
              </a>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
