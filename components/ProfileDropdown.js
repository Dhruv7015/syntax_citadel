"use client";
import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { X, LogOut, LogIn, Trophy, Flame, Heart, Sparkles, Check, ChevronDown } from "lucide-react";
import { useAuth } from "@/app/context/AuthContext";

export const AVATAR_OPTIONS = [
  { id: "mage", name: "Cyber Mage", emoji: "🧙‍♂️", bg: "from-purple-600 to-indigo-800" },
  { id: "robot", name: "Bit Droid", emoji: "🤖", bg: "from-cyan-500 to-blue-700" },
  { id: "ninja", name: "Syntax Ninja", emoji: "🥷", bg: "from-slate-700 to-zinc-950" },
  { id: "dragon", name: "Code Drake", emoji: "🐲", bg: "from-emerald-500 to-teal-800" },
  { id: "fox", name: "Swift Fox", emoji: "🦊", bg: "from-orange-500 to-amber-700" },
  { id: "knight", name: "Citadel Knight", emoji: "⚔️", bg: "from-rose-600 to-purple-900" },
];

export function getRankTitle(points) {
  const pts = points || 0;
  if (pts >= 1000) return "Grandmaster";
  if (pts >= 500) return "Citadel Champion";
  if (pts >= 200) return "Syntax Adept";
  return "Code Initiate";
}

export default function ProfileDropdown({ onClose, anchorRef }) {
  const router = useRouter();
  const { user, progress, logout, previewUnlockAll, togglePreviewUnlockAll } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState(null);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const popoverRef = useRef(null);

  const [currentAvatarId, setCurrentAvatarId] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("syntax_citadel_avatar") || "mage";
    }
    return "mage";
  });

  const selectedAvatar = AVATAR_OPTIONS.find((a) => a.id === currentAvatarId) || AVATAR_OPTIONS[0];

  const points = progress?.points ?? user?.points ?? 0;
  const streak = progress?.streak ?? user?.streak ?? 0;
  const lives = progress?.lives ?? user?.lives ?? 5;
  const solvedCount = progress?.solved?.length || 0;
  const username = user?.username || (user?.email ? user.email.split("@")[0] : "Player");
  const rank = getRankTitle(points);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync avatar selection to localStorage and notify other components
  const handleSelectAvatar = (avatarId) => {
    setCurrentAvatarId(avatarId);
    if (typeof window !== "undefined") {
      localStorage.setItem("syntax_citadel_avatar", avatarId);
      window.dispatchEvent(new Event("avatar-changed"));
    }
    setShowAvatarPicker(false);
  };

  // Position popover relative to anchor button in viewport
  useLayoutEffect(() => {
    function updatePosition() {
      if (!anchorRef?.current) return;
      const rect = anchorRef.current.getBoundingClientRect();
      const popoverWidth = 330;
      let left = rect.left;

      // Keep inside screen boundaries
      if (left + popoverWidth > window.innerWidth - 12) {
        left = window.innerWidth - popoverWidth - 12;
      }
      if (left < 12) {
        left = 12;
      }

      setCoords({
        top: rect.bottom + 8,
        left,
      });
    }

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [anchorRef]);

  if (!mounted || !coords) return null;

  return createPortal(
    <>
      {/* Click outside backdrop layer */}
      <div className="fixed inset-0 z-9998 bg-black/40 backdrop-blur-xs" onClick={onClose} />

      {/* Collapsible Profile Window */}
      <div
        ref={popoverRef}
        style={{ top: coords.top, left: coords.left }}
        className="fixed z-9999 w-82.5 max-w-[calc(100vw-24px)] bg-slate-950 border border-emerald-500/30 rounded-2xl font-mono text-white shadow-[0_12px_45px_rgba(0,0,0,0.8),0_0_25px_rgba(16,185,129,0.15)] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner with Close Button */}
        <div className={`relative h-20 bg-linear-to-r ${selectedAvatar.bg} p-3 flex items-start justify-between`}>
          <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{user ? "ONLINE" : "GUEST"}</span>
          </div>

          <button
            onClick={onClose}
            className="text-white/70 hover:text-white p-1 rounded-lg bg-black/30 hover:bg-black/50 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Picture & User Info Header */}
        <div className="px-5 pt-0 pb-4 relative">
          {/* Large Avatar Badge */}
          <div className="flex items-end justify-between -mt-10 mb-3">
            <div className="relative group">
              <button
                type="button"
                onClick={() => setShowAvatarPicker((prev) => !prev)}
                className={`w-18 h-18 rounded-2xl bg-linear-to-br ${selectedAvatar.bg} border-4 border-slate-950 shadow-[0_0_20px_rgba(0,0,0,0.6)] flex items-center justify-center text-3xl cursor-pointer hover:scale-105 transition-transform duration-200 relative`}
                title="Click to change profile picture"
              >
                <span>{selectedAvatar.emoji}</span>
                <span className="absolute -bottom-1 -right-1 bg-emerald-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-slate-900 flex items-center gap-0.5">
                  <Sparkles className="w-2.5 h-2.5" />
                </span>
              </button>
            </div>

            {/* Rank Tag */}
            <div className="text-right">
              <span className="text-[10px] font-black uppercase text-amber-400 bg-amber-950/60 border border-amber-500/30 px-2.5 py-1 rounded-lg tracking-wider">
                👑 {rank}
              </span>
            </div>
          </div>

          {/* Avatar Picker Drawer (Toggleable) */}
          {showAvatarPicker && (
            <div className="mb-4 p-3 bg-zinc-900/90 border border-emerald-500/30 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-400">Choose Profile Picture</span>
                <button
                  onClick={() => setShowAvatarPicker(false)}
                  className="text-zinc-500 hover:text-white text-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {AVATAR_OPTIONS.map((avatar) => {
                  const isSelected = avatar.id === currentAvatarId;
                  return (
                    <button
                      key={avatar.id}
                      onClick={() => handleSelectAvatar(avatar.id)}
                      className={`h-10 rounded-xl flex items-center justify-center text-lg transition-transform bg-linear-to-br ${avatar.bg} cursor-pointer relative hover:scale-110 ${
                        isSelected ? "ring-2 ring-emerald-400 scale-105" : "opacity-80 hover:opacity-100"
                      }`}
                      title={avatar.name}
                    >
                      <span>{avatar.emoji}</span>
                      {isSelected && (
                        <span className="absolute -top-1 -right-1 bg-emerald-500 text-black rounded-full p-0.5">
                          <Check className="w-2 h-2" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* User Name & Email */}
          <div>
            <h3 className="text-lg font-black tracking-tight text-white flex items-center gap-1.5">
              {username}
            </h3>
            <p className="text-xs text-zinc-400 truncate max-w-70">
              {user ? user.email : "Sign in to save your cloud progress"}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-2.5 flex items-center gap-2.5">
              <span className="text-purple-400 text-lg shrink-0">
                <Trophy className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase">Score XP</p>
                <p className="text-sm font-black text-purple-300">{points}</p>
              </div>
            </div>

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-2.5 flex items-center gap-2.5">
              <span className="text-orange-400 text-lg shrink-0">
                <Flame className="w-5 h-5" />
              </span>
              <div>
                <p className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase">Streak</p>
                <p className="text-sm font-black text-orange-400">{streak} Days</p>
              </div>
            </div>

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-2.5 flex items-center gap-2.5">
              <span className="text-rose-500 text-lg shrink-0">
                <Heart className="w-5 h-5 fill-rose-500" />
              </span>
              <div>
                <p className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase">Lives</p>
                <p className="text-sm font-black text-rose-400">{lives} / 5</p>
              </div>
            </div>

            <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-2.5 flex items-center gap-2.5">
              <span className="text-emerald-400 text-lg shrink-0">🎯</span>
              <div>
                <p className="text-[10px] text-zinc-400 font-bold tracking-wider uppercase">Solved</p>
                <p className="text-sm font-black text-emerald-400">{solvedCount} Done</p>
              </div>
            </div>
          </div>

          {/* Preview Mode Toggle: Unlock All Worlds & Levels */}
          <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold text-zinc-200">🔓 Preview Mode</p>
              <p className="text-[10px] text-zinc-400">Unlock all worlds &amp; levels</p>
            </div>
            <button
              type="button"
              onClick={togglePreviewUnlockAll}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border transition cursor-pointer ${
                previewUnlockAll
                  ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-300"
                  : "bg-zinc-900 border-zinc-700 text-zinc-400"
              }`}
            >
              {previewUnlockAll ? "ON" : "OFF"}
            </button>
          </div>

          {/* Action Button: Logout or Login */}
          <div className="mt-3 pt-3 border-t border-zinc-800/80">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  logout();
                }}
                className="w-full flex items-center justify-center gap-2 bg-rose-950/50 hover:bg-rose-900/70 border border-rose-500/40 text-rose-300 py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out of Citadel</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  router.push("/login");
                }}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Log In / Sign Up</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
