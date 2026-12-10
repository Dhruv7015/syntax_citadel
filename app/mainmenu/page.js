"use client";
import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, Lock, Trophy, Flame, ArrowLeft, LogIn, LogOut, ChevronDown } from 'lucide-react';
import { getWorldTheme } from '@/lib/worlds';
import { useAuth } from '@/app/context/AuthContext';
import StreakCalendar from '@/components/StreakCalendar';
import ProfileDropdown, { AVATAR_OPTIONS } from '@/components/ProfileDropdown';
import WorldBackground from '@/components/WorldBackground';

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

const WORLD_ORDER = [
  { id: 1, name: "WORLD-1", slug: "forest" },
  { id: 2, name: "WORLD-2", slug: "iceworld" },
  { id: 3, name: "WORLD-3", slug: "desert" },
  { id: 4, name: "WORLD-4", slug: "ocean" },
  { id: 5, name: "WORLD-5", slug: "volcano" },
  { id: 6, name: "WORLD-6", slug: "sky" },
  { id: 7, name: "WORLD-7", slug: "cave" },
  { id: 8, name: "WORLD-8", slug: "swamp" },
  { id: 9, name: "WORLD-9", slug: "tundra" },
  { id: 10, name: "WORLD-10", slug: "space" },
];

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

function getTotalQuestionsForWorld(slug) {
  const worldData = WORLD_DATA[slug];
  if (!worldData) return 0;
  return Object.values(worldData).reduce(
    (sum, level) => sum + (level.questions?.length || 0),
    0
  );
}

export default function MainMenu() {
  const router = useRouter();
  const { user, loading, progress, logout, previewUnlockAll } = useAuth();
  const [showCalendar, setShowCalendar] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const streakButtonRef = useRef(null);
  const profileButtonRef = useRef(null);

  const [avatarId, setAvatarId] = useState('mage');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('syntax_citadel_avatar') || 'mage';
      setAvatarId(saved);
      const handleAvatarChange = () => {
        setAvatarId(localStorage.getItem('syntax_citadel_avatar') || 'mage');
      };
      window.addEventListener('avatar-changed', handleAvatarChange);
      return () => window.removeEventListener('avatar-changed', handleAvatarChange);
    }
  }, []);

  const currentAvatar = AVATAR_OPTIONS.find((a) => a.id === avatarId) || AVATAR_OPTIONS[0];

  // Fallback default values if database is disconnected or user is a guest
  const lives = progress?.lives ?? 5;
  const streak = progress?.streak ?? 0;
  const points = progress?.points ?? 0;
  const solved = progress?.solved ?? [];

  function solvedCountForWorld(slug) {
    return solved.filter(p => p.world === slug).length;
  }

  function isWorldComplete(slug) {
    const total = getTotalQuestionsForWorld(slug);
    if (total === 0) return false;
    return solvedCountForWorld(slug) >= total;
  }

  const levels = WORLD_ORDER.map((w, index) => {
    // Unlock all worlds in Preview Mode, otherwise require previous world completion
    const prevComplete = previewUnlockAll || index === 0 || isWorldComplete(WORLD_ORDER[index - 1].slug);
    return {
      ...w,
      status: prevComplete ? "unlocked" : "locked",
    };
  });

  const handleLevelClick = (clickedLevel, index) => {
    if (clickedLevel.status === "locked") {
      alert(`🔒 Complete all levels in "${levels[index - 1]?.name}" first to clear the path!`);
    } else {
      router.push(`/play/${clickedLevel.slug}`);
    }
  };

  return (
    <main className="flex flex-col justify-between min-h-screen bg-linear-to-b from-slate-950 via-emerald-950/40 to-neutral-950 font-mono text-white p-6 relative overflow-hidden">

      {/* Animated constellation + aurora background */}
      <WorldBackground variant="mainmenu" />

      {/* TOP NAV BAR */}
      <header suppressHydrationWarning className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between bg-emerald-950/30 backdrop-blur border border-emerald-500/20 rounded-2xl p-2 md:p-3 gap-2 shadow-[0_0_20px_rgba(16,185,129,0.05)]">
        
        {/* Sleek Collapsible Profile Trigger Button */}
        <div className="relative">
          <button
            ref={profileButtonRef}
            type="button"
            onClick={() => setShowProfile((prev) => !prev)}
            className="flex items-center gap-2 bg-black/40 hover:bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400/60 pl-1.5 pr-2.5 sm:pr-3 py-1.5 rounded-2xl transition-all duration-200 cursor-pointer group shadow-[0_0_15px_rgba(16,185,129,0.1)] active:scale-95"
            title="Open Profile"
          >
            {/* Avatar Pill */}
            <div className={`w-8 h-8 rounded-xl bg-linear-to-br ${currentAvatar.bg} flex items-center justify-center text-base shadow-sm shrink-0 border border-white/20 group-hover:scale-105 transition-transform`}>
              <span>{currentAvatar.emoji}</span>
            </div>

            {/* Username / Status */}
            <div className="text-left hidden sm:block">
              <p suppressHydrationWarning className="text-xs font-black text-emerald-300 group-hover:text-emerald-200 truncate max-w-30 leading-tight">
                {user ? (user.username || user.email?.split('@')[0]) : 'Guest'}
              </p>
              <p suppressHydrationWarning className="text-[10px] text-zinc-400 flex items-center gap-1 leading-tight">
                <span className={`w-1.5 h-1.5 rounded-full ${user ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-500'}`} />
                <span>{user ? 'Profile' : 'Sign in'}</span>
              </p>
            </div>

            <ChevronDown className={`w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-300 transition-transform duration-200 ${showProfile ? 'rotate-180' : ''}`} />
          </button>

          {showProfile && (
            <ProfileDropdown
              onClose={() => setShowProfile(false)}
              anchorRef={profileButtonRef}
            />
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Heart Deck Units */}
          <div suppressHydrationWarning className="flex items-center px-2 sm:px-3 h-10 bg-black/40 rounded-xl border border-emerald-800/40 shrink-0">
            <span className="text-gray-400 text-2.75 font-bold hidden md:inline mr-2 tracking-wider">LIVES:</span>
            <div className="flex space-x-0.5 sm:space-x-1">
              {Array.from({ length: Math.max(0, lives) }).map((_, i) => (
                <Heart key={`active-${i}`} className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 fill-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.7)] animate-pulse shrink-0" />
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
              <span className="text-sm sm:text-lg text-orange-500 animate-bounce"><Flame /></span>
              <span suppressHydrationWarning className="text-orange-400 font-black text-xs sm:text-sm whitespace-nowrap">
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
            <span suppressHydrationWarning className="text-purple-300 font-black text-xs sm:text-sm whitespace-nowrap tracking-wide">
              {points}
            </span>
          </div>
        </div>
      </header>

      {/* 🌲 MIDDLE LEVEL MAP AREA */}
      <section className="relative z-10 flex-1 w-full max-w-4xl mx-auto my-8 flex flex-col items-center justify-center">
        <div className="text-center mb-8">
          <span suppressHydrationWarning className="text-xs tracking-widest uppercase font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            {user ? `WELCOME, ${user.username || (user.email ? user.email.split('@')[0] : 'PLAYER')}!` : "WELCOME, GUEST!"}
          </span>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-teal-200 to-fuchsia-400 mt-1 drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            CHOOSE YOUR JOURNEY
          </h2>
        </div>

        {/* Level Path Grid System */}
        <div suppressHydrationWarning className="grid grid-cols-2 md:grid-cols-5 gap-6 w-full p-4 justify-items-center">
          {levels.map((level, index) => {
            const isLocked = level.status === "locked";
            const isUnlocked = level.status === "unlocked";
            const theme = getWorldTheme(level.slug);
            const solvedCount = solvedCountForWorld(level.slug);
            const totalQuestions = getTotalQuestionsForWorld(level.slug);

            return (
              <button
                key={level.id}
                onClick={() => handleLevelClick(level, index)}
                className={`group relative flex flex-col items-center justify-center w-28 h-28 rounded-2xl border transition-all duration-300 outline-none overflow-hidden
                  ${isLocked ? "bg-neutral-900/40 border-neutral-800 text-neutral-600 cursor-pointer" : ""}
                  ${isUnlocked ? `bg-linear-to-br ${theme.tileUnlocked} hover:scale-105 active:scale-95` : ""}
                `}
              >
                {/* THE LOCK GRAPHIC OVERLAY */}
                {isLocked && (
                  <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center z-20 p-1">
                    <Lock className="w-8 h-8 text-neutral-600 group-hover:text-neutral-400 group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-[9px] text-zinc-600 font-bold tracking-tighter mt-1">
                      LOCKED
                    </span>
                  </div>
                )}

                {/* THE REVEALED CONTENT */}
                <span className={`text-2xl font-black mb-1 transition-colors duration-300 
                  ${isLocked ? "text-neutral-700" : "text-emerald-400 group-hover:text-fuchsia-400"}`}>
                  {String(level.id).padStart(2, '0')}
                </span>

                <span className={`text-[10px] uppercase font-bold tracking-tight text-center px-1 line-clamp-2 transition-colors duration-300
                  ${isLocked ? "text-neutral-600" : theme.menuAccentText}`}>
                  {level.slug}
                </span>

                {!isLocked && (
                  <span className="text-[8px] text-zinc-500 mt-0.5">
                    {Math.min(solvedCount, totalQuestions)}/{totalQuestions}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

    </main>
  );
}