"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Heart, Lock, Trophy, Flame, ArrowLeft, Star, Box, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { getWorldTheme } from '@/lib/worlds';
import { getLevelData } from '@/lib/levels';
import dynamic from 'next/dynamic';
import { useAuth } from '@/app/context/AuthContext';
import StreakCalendar from '@/components/StreakCalendar';
import WorldBackground from '@/components/WorldBackground';

// Dynamic import for Monaco / CodingPanel (Client-side only)
const CodingPanel = dynamic(() => import('@/components/CodingPanel'), {
  ssr: false,
  loading: () => <div className="p-4 text-white font-mono">Loading IDE...</div>
});

const GameArena = () => {
  const router = useRouter();
  const params = useParams();

  // Extract params safely
  const world = params?.worldId || params?.world;
  const levelId = params?.levelId || params?.level;

  const theme = getWorldTheme(world);
  const levelData = getLevelData(world, levelId);

  const [activeQuestion, setActiveQuestion] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const streakButtonRef = useRef(null);

  const { user, loading, progress, markSolved, fetchProgress } = useAuth();
  const [secondsLeft, setSecondsLeft] = useState(progress?.next_life_seconds || 0);
  const [localSolvedIds, setLocalSolvedIds] = useState([]);
  const [localPointsDelta, setLocalPointsDelta] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  const CELEBRATION_PARTICLES = [
    { icon: '🍃', tx: '-90px', ty: '-55px', delay: '0ms' },
    { icon: '✨', tx: '-45px', ty: '-85px', delay: '60ms' },
    { icon: '🌟', tx: '0px', ty: '-95px', delay: '120ms' },
    { icon: '🌿', tx: '50px', ty: '-80px', delay: '80ms' },
    { icon: '🎉', tx: '95px', ty: '-50px', delay: '140ms' },
    { icon: '✨', tx: '-110px', ty: '-25px', delay: '160ms' },
    { icon: '🍀', tx: '110px', ty: '-20px', delay: '100ms' }
  ];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !loading && !user) router.push('/login');
  }, [isMounted, loading, user]);

  useEffect(() => {
    if (progress?.next_life_seconds !== undefined) {
      setSecondsLeft(progress.next_life_seconds);
    }
  }, [progress?.next_life_seconds]);

  useEffect(() => {
    // When server progress updates, reset local delta
    setLocalPointsDelta(0);
  }, [progress?.points]);

  const lives = progress?.lives ?? 5;
  const streak = progress?.streak ?? 0;
  const serverPoints = progress?.points ?? 0;
  const points = serverPoints + localPointsDelta;
  const serverSolved = progress?.solved ?? [];

  // Countdown timer for next heart
  useEffect(() => {
    if (lives >= 5 || secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          const token = localStorage.getItem("token");
          if (token && fetchProgress) fetchProgress(token);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [lives, secondsLeft, fetchProgress]);

  const formatTimer = (sec) => {
    if (!sec || sec <= 0) return '';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleClosePanel = async () => {
    setActiveQuestion(null);
    const token = localStorage.getItem("token");
    if (token && fetchProgress) {
      await fetchProgress(token);
    }
  };

  if (!isMounted || loading || !user) {
    return <div className='min-h-screen bg-slate-950' />;
  }

  if (!levelData) {
    return (
      <div className='min-h-screen bg-slate-950 text-white flex items-center justify-center font-mono'>
        Level not found (World: {world}, Level: {levelId})
      </div>
    );
  }

  // Safely extract questions from object { q1, q2, q3 } or array format
  const questionsList = Array.isArray(levelData)
    ? levelData
    : levelData.questions || Object.values(levelData);

  const questionData = activeQuestion;

  // Which question IDs are solved for this exact world + level
  const serverSolvedIds = serverSolved
    .filter(p => p.world === world && Number(p.level) === Number(levelId))
    .map(p => p.questionId);

  const solvedIds = Array.from(new Set([...serverSolvedIds, ...localSolvedIds]));
  const solvedCount = questionsList.filter(q => solvedIds.includes(q.id)).length;
  const totalQuestions = questionsList.length;
  const isLevelCleared = totalQuestions > 0 && solvedCount >= totalQuestions;
  const progressPercent = totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;

  // Called by CodingPanel when a question is answered correctly
  async function handleSolve(questionId, awardedPoints) {
    const q = questionsList.find(item => item.id === questionId);
    const xpPoints = awardedPoints || q?.xp || q?.points || 100;
    const nextSolved = Array.from(new Set([...solvedIds, questionId]));
    const nextCount = questionsList.filter(item => nextSolved.includes(item.id)).length;

    setLocalSolvedIds(prev => Array.from(new Set([...prev, questionId])));
    setLocalPointsDelta(prev => prev + xpPoints);

    if (totalQuestions > 0 && nextCount >= totalQuestions) {
      setShowCelebration(true);
    }

    await markSolved(world, levelId, questionId, xpPoints);
  }

  return (
    <main className={`min-h-screen bg-linear-to-b ${theme.bgGradient} font-mono text-white p-4 sm:p-6 relative overflow-hidden`}>

      <WorldBackground variant={world} paused={Boolean(activeQuestion)} />

      {/* TOP BAR */}
      <div className="relative z-10 max-w-3xl mx-auto flex items-center justify-between mb-6">
        <button
          onClick={() => router.push(`/play/${world}`)}
          className='flex items-center space-x-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer'
        >
          <ArrowLeft className='w-4 h-4' />
          <span>Back to Levels</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Lives & Renewal Timer */}
          <div className="flex items-center px-2 sm:px-3 h-10 bg-black/40 rounded-xl border border-emerald-800/40 shrink-0 gap-2">
            <span className="text-gray-400 text-xs font-bold hidden md:inline tracking-wider">LIVES:</span>
            <div className="flex space-x-0.5 sm:space-x-1">
              {Array.from({ length: Math.max(0, lives) }).map((_, i) => (
                <Heart key={`active-${i}`} className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 fill-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.7)] animate-pulse shrink-0" />
              ))}
              {Array.from({ length: Math.max(0, 5 - lives) }).map((_, i) => (
                <Heart key={`empty-${i}`} className="w-5 h-5 text-zinc-700 fill-zinc-800/50" />
              ))}
            </div>
            {lives < 5 && secondsLeft > 0 && (
              <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-800/50 flex items-center gap-1" title="Time until next heart renews">
                ⏳ {formatTimer(secondsLeft)}
              </span>
            )}
          </div>

          {/* Streak — clickable, opens the calendar dropdown */}
          <div className="relative">
            <button
              ref={streakButtonRef}
              type="button"
              onClick={() => setShowCalendar(true)}
              className="flex items-center gap-1 bg-black/40 px-3 py-1.5 rounded-xl border border-zinc-700 text-xs font-bold cursor-pointer hover:border-orange-500/40 transition-colors"
            >
              <Flame className="w-4 h-4 text-orange-400" /> {streak}
            </button>

            {showCalendar && (
              <StreakCalendar
                onClose={() => setShowCalendar(false)}
                anchorRef={streakButtonRef}
              />
            )}
          </div>

          {/* Trophy */}
          <div className="flex items-center gap-1 bg-black/40 px-3 py-1.5 rounded-xl border border-zinc-700 text-xs font-bold">
            <Trophy className="w-4 h-4 text-purple-400" /> {points}
          </div>
        </div>
      </div>

      <h1 className={`relative z-10 text-2xl font-black text-center mb-6 text-transparent bg-clip-text bg-linear-to-r ${theme.titleGradient} ${theme.titleGlow}`}>
        {levelData.title || `${world?.toUpperCase()} - LEVEL ${levelId}`}
      </h1>

      {/* WELCOME BANNER */}
      <div className="relative z-10 max-w-3xl mx-auto flex items-center justify-between bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 mb-6">
        <div>
          <h2 className="font-bold text-sm">Welcome, Code Warrior!</h2>
          <p className="text-xs text-zinc-400">Complete all questions to unlock the next level.</p>
        </div>
        <div className="text-3xl"><Trophy /></div>
      </div>

      {/* PROGRESS */}
      <div className="relative z-10 max-w-3xl mx-auto bg-zinc-900/70 backdrop-blur border border-zinc-800 rounded-2xl p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-zinc-400">📊 LEVEL PROGRESS</h3>
          <span className="text-xs font-bold text-emerald-400">
            {solvedCount} / {totalQuestions} ({progressPercent}%)
          </span>
        </div>

        {/* Animated smooth fill bar */}
        <div className="w-full h-2 bg-zinc-800/90 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-linear-to-r from-emerald-500 via-teal-400 to-amber-300 rounded-full transition-all duration-700 ease-out shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-6">
            {questionsList.map((q, i) => {
              const qSolved = solvedIds.includes(q.id);
              return (
                <div key={q.id || i} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-3.5 h-3.5 rounded-full transition-all duration-500 ${
                      qSolved
                        ? `${theme.accentDot} shadow-[0_0_10px_rgba(52,211,153,0.75)] scale-110`
                        : "bg-zinc-700"
                    }`}
                  />
                  <span className={`text-[10px] font-bold ${qSolved ? "text-emerald-400" : "text-zinc-500"}`}>
                    Q{i + 1}
                  </span>
                </div>
              );
            })}
          </div>
          {isLevelCleared && (
            <span className="text-[11px] font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
              ✓ Cleared
            </span>
          )}
        </div>
      </div>

      {/* QUESTION CARDS */}
      <div className="relative z-10 max-w-3xl mx-auto space-y-4">
        {questionsList.map((q, idx) => {
          const isSolved = solvedIds.includes(q.id);
          return (
            <div
              key={q.id || q.title}
              style={{ animationDelay: `${idx * 65}ms` }}
              className={`sc-animate-card-enter flex items-center justify-between backdrop-blur rounded-2xl p-4 border transition-all duration-300 hover:-translate-y-0.5 ${
                isSolved
                  ? "bg-emerald-950/25 border-emerald-500/35 hover:border-emerald-400/60"
                  : "bg-zinc-900/70 border-zinc-800 hover:border-emerald-500/40"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{q.icon || "📜"}</div>
                <div>
                  <h2 className="font-bold text-sm flex items-center gap-2">
                    <span>{q.title}</span>
                    {isSolved && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </h2>
                  <div className="flex gap-2 my-1">
                    {q.tags?.map(tag => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-800 border border-zinc-700">{tag}</span>
                    ))}
                  </div>
                  <p className="text-xs text-zinc-400 text-start">{q.description}</p>
                  <div className="text-[10px] text-zinc-500 mt-1 flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {q.xp || 50} XP · 📊 {q.difficulty || "Easy"}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0 ml-3">
                <p className={`text-[10px] mb-1 ${isSolved ? "text-emerald-400 font-bold" : "text-zinc-500"}`}>
                  {isSolved ? "Solved ✓" : "Not Solved"}
                </p>
                <button
                  onClick={() => {
                    if (!isSolved && lives <= 0) {
                      alert(`You are out of lives! Next heart renews in ${formatTimer(secondsLeft) || '35:00'}. Please wait.`);
                      return;
                    }
                    setActiveQuestion(q);
                  }}
                  className={`text-xs font-bold px-4 py-2 rounded-xl bg-linear-to-br ${theme.tileUnlocked} cursor-pointer hover:opacity-90 transition-all`}
                >
                  {isSolved ? "Review →" : "Start →"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* LEVEL-CLEAR CELEBRATION OR NEXT LEVEL TEASER */}
      {isLevelCleared ? (
        <div className="relative z-10 max-w-3xl mx-auto mt-6 rounded-2xl border border-emerald-400/50 bg-linear-to-r from-emerald-950/85 via-teal-950/80 to-slate-900/90 p-6 shadow-[0_0_30px_rgba(16,185,129,0.25)] overflow-hidden sc-animate-card-enter">
          {/* Confetti burst when freshly cleared */}
          {showCelebration && (
            <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center" aria-hidden="true">
              {CELEBRATION_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  className="sc-animate-confetti absolute text-xl select-none"
                  style={{ '--tx': p.tx, '--ty': p.ty, animationDelay: p.delay }}
                >
                  {p.icon}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                  Level {levelId} Cleared!
                </p>
                <h2 className="font-black text-lg text-white">
                  {Number(levelId) < 10
                    ? `Path to Level ${Number(levelId) + 1} Unlocked!`
                    : `${theme.name} Conquered!`}
                </h2>
              </div>
            </div>

            {Number(levelId) < 10 ? (
              <button
                onClick={() => router.push(`/play/${world}/${Number(levelId) + 1}`)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-lg cursor-pointer shrink-0"
              >
                <span>Next Level</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => router.push('/mainmenu')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 shadow-lg cursor-pointer shrink-0"
              >
                <span>Return to World Map</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="relative z-10 max-w-3xl mx-auto flex items-center justify-between bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 mt-6 opacity-75">
          <div className="text-3xl"><Lock className="w-8 h-8 text-zinc-600" /></div>
          <div className="text-center">
            <p className="text-xs text-zinc-500">Complete all {totalQuestions} questions to unlock</p>
            <h2 className="font-black text-lg">
              {Number(levelId) < 10 ? `LEVEL ${Number(levelId || 1) + 1}` : 'NEXT WORLD'}
            </h2>
          </div>
          <div className="text-3xl"><Box /></div>
        </div>
      )}

      {/* RESPONSIVE CODING PANEL OVERLAY */}
      {activeQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-2 sm:p-4 md:p-6">
          <div className="relative w-full max-w-7xl h-[95dvh] sm:h-[90vh] bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl flex flex-col overflow-hidden">

            {/* FLOATING CLOSE BUTTON */}
            <button
              onClick={handleClosePanel}
              className="absolute top-3 right-3 z-30 p-1.5 rounded-lg bg-slate-800/90 hover:bg-rose-600 text-slate-300 hover:text-white transition border border-slate-700 cursor-pointer"
              title="Close Panel"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* CODING PANEL COMPONENT */}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <CodingPanel
                key={activeQuestion.id || activeQuestion.title}
                question={activeQuestion}
                levelData={levelData}
                questionData={questionData}
                currentLevel={levelId}
                world={world}
                onSolve={handleSolve}
                onClose={handleClosePanel}
              />
            </div>

          </div>
        </div>
      )}

    </main>
  );
};

export default GameArena;