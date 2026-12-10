"use client";
import React, { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Heart, Lock, Trophy, Flame, ArrowLeft, Check, Crown, Flag } from 'lucide-react';
import { getWorldTheme } from '@/lib/worlds';
import { useAuth } from '@/app/context/AuthContext';
import StreakCalendar from '@/components/StreakCalendar';
import WorldBackground from '@/components/WorldBackground';
import { AVATAR_OPTIONS } from '@/components/ProfileDropdown';

import forestData from '@/data/levels/forest';
import iceworldData from '@/data/levels/iceworld';
import desertData from '@/data/levels/desert';
import oceanData from '@/data/levels/ocean';
import volcanoData from '@/data/levels/volcano';
import skyData from '@/data/levels/sky';
import caveData from '@/data/levels/cave';
import swampData from '@/data/levels/swamp';
import tundraData from '@/data/levels/tundra';
import spaceData from '@/data/levels/space';

const WORLD_DATA = {
  forest: forestData,
  iceworld: iceworldData,
  desert: desertData,
  ocean: oceanData,
  volcano: volcanoData,
  sky: skyData,
  cave: caveData,
  swamp: swampData,
  tundra: tundraData,
  space: spaceData,
};

const WORLD_PATH_COLORS = {
  forest: '#10b981',
  iceworld: '#22d3ee',
  desert: '#f59e0b',
  ocean: '#38bdf8',
  volcano: '#ef4444',
  sky: '#818cf8',
  cave: '#e879f9',
  swamp: '#84cc16',
  tundra: '#94a3b8',
  space: '#a78bfa',
};

const PATH_WIDTH = 760;
const STEP_Y = 148;
const PATH_HEIGHT = STEP_Y * 10;
const NODE_OFFSETS = [0, 140, 210, 140, 0, -140, -210, -140, 0, 0];

function getNodeCoords(index) {
  const cx = PATH_WIDTH / 2 + (NODE_OFFSETS[index] || 0);
  const cy = index * STEP_Y + STEP_Y / 2;
  return { cx, cy };
}

export default function WorldLevels() {
  const router = useRouter();
  const params = useParams();
  const world = params.world;
  const theme = getWorldTheme(world);
  const worldData = WORLD_DATA[world];
  const pathAccent = WORLD_PATH_COLORS[world] || '#10b981';

  const { user, loading, progress, previewUnlockAll } = useAuth();
  const [showCalendar, setShowCalendar] = useState(false);
  const [shakingLevelId, setShakingLevelId] = useState(null);
  const [lockedNotice, setLockedNotice] = useState('');
  const [avatarId, setAvatarId] = useState('mage');
  const streakButtonRef = useRef(null);
  const shakeTimerRef = useRef(null);
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [loading, user, router]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setAvatarId(localStorage.getItem('syntax_citadel_avatar') || 'mage');
    }
    return () => {
      if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  if (loading || !user) {
    return <div className='min-h-screen bg-slate-950' />;
  }

  const lives = progress?.lives ?? 5;
  const streak = progress?.streak ?? 0;
  const points = progress?.points ?? 0;
  const solved = progress?.solved ?? [];
  const playerAvatar = AVATAR_OPTIONS.find((a) => a.id === avatarId) || AVATAR_OPTIONS[0];

  // Which question IDs are solved for this world + level
  function solvedIdsForLevel(levelId) {
    return solved
      .filter(p => p.world === world && Number(p.level) === Number(levelId))
      .map(p => p.questionId);
  }

  // A level is complete when every one of its question IDs is solved
  function isLevelComplete(levelId) {
    const levelData = worldData?.[levelId];
    if (!levelData) return false;
    const requiredIds = levelData.questions.map(q => q.id);
    const solvedIds = solvedIdsForLevel(levelId);
    return requiredIds.every(id => solvedIds.includes(id));
  }

  // Build the 1-10 level list with real unlock + completion status
  const levels = Array.from({ length: 10 }, (_, i) => {
    const levelId = i + 1;
    const prevComplete = previewUnlockAll || levelId === 1 || isLevelComplete(levelId - 1);
    const cleared = isLevelComplete(levelId);
    return { id: levelId, status: prevComplete ? "unlocked" : "locked", cleared };
  });

  const clearedLevelsCount = levels.filter((l) => l.cleared).length;
  const nextActiveLevelId = levels.find((l) => l.status === "unlocked" && !l.cleared)?.id || null;

  const handleLevelClick = (clickedLevel, index) => {
    if (clickedLevel.status === "locked") {
      setShakingLevelId(clickedLevel.id);
      if (shakeTimerRef.current) clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = setTimeout(() => setShakingLevelId(null), 450);

      setLockedNotice(`🔒 Complete Level ${String(levels[index - 1]?.id || 1).padStart(2, '0')} first to clear the path!`);
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = setTimeout(() => setLockedNotice(''), 3200);
    } else {
      router.push(`/play/${world}/${clickedLevel.id}`);
    }
  };

  return (
    <main className={`flex flex-col min-h-screen bg-linear-to-b ${theme.bgGradient} font-mono text-white p-4 sm:p-6 relative overflow-x-hidden`}>

      <WorldBackground variant={world} />

      {/* TOP NAV BAR */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between bg-black/35 backdrop-blur border border-white/10 rounded-2xl p-2 md:p-4 gap-2">
        <button
          onClick={() => router.push('/mainmenu')}
          className="group flex items-center space-x-2 bg-rose-950/60 px-2.5 py-2 border border-rose-500/30 md:px-4 md:py-2 rounded-xl text-rose-300 font-bold transition-all duration-300 hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
        >
          <span className='shrink-0'><ArrowLeft className="w-4 h-4" /></span>
          <span className='text-xs md:text-sm whitespace-nowrap tracking-wide'>Map</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Heart Deck Units */}
          <div className="flex items-center px-2 sm:px-3 h-10 bg-black/40 rounded-xl border border-emerald-800/40 shrink-0">
            <span className="text-gray-400 text-2.75 font-bold hidden md:inline mr-2 tracking-wider">LIVES:</span>
            <div className="flex space-x-0.5 sm:space-x-1">
              {Array.from({ length: Math.max(0, lives) }).map((_, i) => (
                <Heart key={`active-${i}`} className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 fill-rose-500 shrink-0" />
              ))}
              {Array.from({ length: Math.max(0, 5 - lives) }).map((_, i) => (
                <Heart key={`empty-${i}`} className="w-5 h-5 text-zinc-700 fill-zinc-800/50" />
              ))}
            </div>
          </div>

          {/* Streak — clickable, opens the calendar dropdown */}
          <div className="relative">
            <button
              ref={streakButtonRef}
              type="button"
              onClick={() => setShowCalendar(true)}
              className="flex items-center space-x-1 bg-black/40 px-2 sm:px-3 h-10 rounded-xl border border-emerald-800/40 shrink-0 cursor-pointer hover:border-orange-500/40 transition-colors"
            >
              <span className="text-sm sm:text-lg text-orange-500"><Flame /></span>
              <span className="text-orange-400 font-black text-xs sm:text-sm whitespace-nowrap">
                {streak} <span className='text-2.5 text-orange-300/70 font-normal ml-0.5'>DAYS</span>
              </span>
            </button>

            {showCalendar && (
              <StreakCalendar
                onClose={() => setShowCalendar(false)}
                anchorRef={streakButtonRef}
              />
            )}
          </div>

          <div className="flex items-center space-x-1 bg-linear-to-r from-purple-950/50 to-emerald-950/50 px-2 sm:px-3 h-10 rounded-xl border border-purple-500/20 shrink-0">
            <span className="text-sm sm:text-lg"><Trophy /></span>
            <span className="text-purple-300 font-black text-xs sm:text-sm whitespace-nowrap tracking-wide">
              {points}
            </span>
          </div>
        </div>
      </header>

      {/* WORLD TITLE + JOURNEY PROGRESS */}
      <section className="relative z-10 flex-1 w-full max-w-4xl mx-auto my-8 flex flex-col items-center">
        <div className="text-center mb-12 w-full">
          <h2 className={`text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-linear-to-r ${theme.titleGradient}`}>
            {theme.name}
          </h2>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-black/40 border border-white/10 text-zinc-300">
              🗺️ Trail Progress: {clearedLevelsCount} / 10 Levels
            </span>
            {nextActiveLevelId && (
              <button
                type="button"
                onClick={() => router.push(`/play/${world}/${nextActiveLevelId}`)}
                className="text-xs font-black px-4 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 transition-transform hover:scale-105 cursor-pointer"
              >
                Continue Level {String(nextActiveLevelId).padStart(2, '0')} →
              </button>
            )}
          </div>

          {lockedNotice && (
            <div className="mt-4 inline-flex items-center gap-2 bg-rose-950/90 border border-rose-500/40 text-rose-200 px-4 py-1.5 rounded-full text-xs font-bold sc-animate-card-enter">
              {lockedNotice}
            </div>
          )}
        </div>

        {/* WINDING STEPPING-STONE ADVENTURE PATH */}
        <div
          className="relative w-full max-w-[760px] mx-auto mt-6 mb-10 select-none"
          style={{ height: `${PATH_HEIGHT}px` }}
        >
          {/* Smooth winding SVG road connecting Level 01 -> Level 10 */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox={`0 0 ${PATH_WIDTH} ${PATH_HEIGHT}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {levels.slice(0, -1).map((lvl, idx) => {
              const p1 = getNodeCoords(idx);
              const p2 = getNodeCoords(idx + 1);
              const d = `M ${p1.cx} ${p1.cy} C ${p1.cx} ${p1.cy + STEP_Y * 0.52}, ${p2.cx} ${p2.cy - STEP_Y * 0.52}, ${p2.cx} ${p2.cy}`;
              const isOpenSegment = levels[idx + 1]?.status === 'unlocked';

              return (
                <g key={lvl.id}>
                  {/* Outer dark road border */}
                  <path
                    d={d}
                    fill="none"
                    stroke="rgba(15, 23, 42, 0.78)"
                    strokeWidth="28"
                    strokeLinecap="round"
                  />
                  {/* Inner path track */}
                  <path
                    d={d}
                    fill="none"
                    stroke={isOpenSegment ? pathAccent : 'rgba(148, 163, 184, 0.16)'}
                    strokeOpacity={isOpenSegment ? 0.42 : 1}
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  {/* Stepping-stone center dash markers */}
                  <path
                    d={d}
                    fill="none"
                    stroke={isOpenSegment ? pathAccent : 'rgba(148, 163, 184, 0.32)'}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="10 14"
                    className={isOpenSegment ? 'sc-animate-vine-dash' : ''}
                  />
                </g>
              );
            })}
          </svg>

          {/* 10 Stepping-Stone Level Nodes along the trail */}
          {levels.map((level, index) => {
            const { cx, cy } = getNodeCoords(index);
            const leftPct = (cx / PATH_WIDTH) * 100;
            const topPct = (cy / PATH_HEIGHT) * 100;

            const isLocked = level.status === "locked";
            const isUnlocked = level.status === "unlocked";
            const isCleared = level.cleared;
            const isActive = level.id === nextActiveLevelId;
            const isShaking = level.id === shakingLevelId;
            const isBoss = level.id === 10;
            const solvedIds = solvedIdsForLevel(level.id);
            const totalQuestions = worldData?.[level.id]?.questions?.length ?? 0;
            const levelTitle = worldData?.[level.id]?.title || `Level ${level.id}`;

            // Place the level title card on the open side away from the path curve
            const labelOnLeft = NODE_OFFSETS[index] > 0;

            return (
              <div
                key={level.id}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center"
              >
                {/* Player Avatar Traveler Token standing on the current active level */}
                {isActive && (
                  <div
                    className="sc-animate-tile-float absolute -top-14 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none"
                    title="Your current position on the trail"
                  >
                    <div className={`w-10 h-10 rounded-full bg-linear-to-br ${playerAvatar.bg} border-2 border-amber-300 flex items-center justify-center text-xl shadow-md`}>
                      <span>{playerAvatar.emoji}</span>
                    </div>
                    <span className="mt-0.5 text-[9px] font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-slate-950 tracking-wider">
                      PLAY
                    </span>
                  </div>
                )}

                {/* Tactile Round Stepping-Stone Node */}
                <button
                  type="button"
                  onClick={() => handleLevelClick(level, index)}
                  style={{ animationDelay: `${index * 45}ms` }}
                  className={`sc-animate-card-enter group relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-b-[7px] flex flex-col items-center justify-center transition-transform duration-200 outline-none cursor-pointer
                    ${isLocked ? 'bg-zinc-900 border-zinc-700 border-b-zinc-950 text-zinc-500 hover:border-rose-500/60' : ''}
                    ${isUnlocked && !isCleared ? `bg-linear-to-b ${theme.tileUnlocked} border-b-slate-950 hover:scale-105 active:translate-y-0.5` : ''}
                    ${isCleared ? 'bg-emerald-950/90 border-emerald-400 border-b-emerald-700 text-emerald-200 hover:scale-105 active:translate-y-0.5' : ''}
                    ${isActive ? 'border-amber-300 border-b-amber-600 scale-105' : ''}
                    ${isShaking ? 'sc-animate-shake border-rose-500 border-b-rose-800' : ''}
                  `}
                >
                  {isLocked ? (
                    <Lock className="w-7 h-7 text-zinc-500 group-hover:text-rose-400 transition-colors" />
                  ) : isCleared ? (
                    <Check className="w-8 h-8 text-emerald-300 stroke-[3]" />
                  ) : isBoss ? (
                    <Crown className="w-7 h-7 text-amber-300" />
                  ) : index === 0 ? (
                    <Flag className="w-7 h-7" />
                  ) : (
                    <span className="text-xl sm:text-2xl font-black">
                      {String(level.id).padStart(2, '0')}
                    </span>
                  )}
                </button>

                {/* Spacious Level Title & Progress Card beside the stepping stone */}
                <div
                  onClick={() => handleLevelClick(level, index)}
                  className={`hidden sm:flex flex-col cursor-pointer absolute top-1/2 -translate-y-1/2 w-48 md:w-52 px-3.5 py-2.5 rounded-xl bg-black/45 backdrop-blur border border-white/10 hover:border-white/25 transition-colors ${
                    labelOnLeft
                      ? 'right-full mr-5 items-end text-right'
                      : 'left-full ml-5 items-start text-left'
                  }`}
                >
                  <span className={`text-[10px] font-black tracking-wider uppercase ${
                    isLocked ? 'text-zinc-500' : isCleared ? 'text-emerald-300' : 'text-zinc-300'
                  }`}>
                    Level {String(level.id).padStart(2, '0')} {isBoss ? '· Boss' : ''}
                  </span>
                  <span className={`text-xs sm:text-sm font-bold leading-snug line-clamp-2 mt-0.5 ${
                    isLocked ? 'text-zinc-600' : 'text-white'
                  }`}>
                    {levelTitle}
                  </span>
                  {!isLocked && (
                    <span className={`text-[10px] mt-1 font-bold ${isCleared ? 'text-emerald-400' : 'text-zinc-400'}`}>
                      {isCleared ? '✓ Cleared' : `${solvedIds.length}/${totalQuestions} solved`}
                    </span>
                  )}
                </div>

                {/* Compact Level Number & Progress pill directly below on narrow mobile screens */}
                <div className="sm:hidden absolute top-full mt-1.5 text-center whitespace-nowrap pointer-events-none">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-black/65 border border-white/10 ${
                    isLocked ? 'text-zinc-500' : isCleared ? 'text-emerald-300' : 'text-zinc-200'
                  }`}>
                    L{level.id}{!isLocked ? ` · ${solvedIds.length}/${totalQuestions}` : ''}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </main>
  );
}
