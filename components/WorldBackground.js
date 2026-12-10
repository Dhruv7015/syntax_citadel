'use client';

import React from 'react';

export default function WorldBackground({ variant = 'mainmenu' }) {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {variant === 'home' && (
        <div className="sc-grid-perspective absolute inset-x-[-30%] bottom-[-25%] h-[65vh] opacity-55" />
      )}

      {variant === 'mainmenu' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/mainmenu-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/55 via-slate-950/35 to-slate-950/75" />
        </>
      )}

      {variant === 'forest' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/forest-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-[#03130f]/60 via-[#03130f]/35 to-[#020f0b]/75" />
        </>
      )}

      {variant === 'iceworld' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/iceworld-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/65 via-slate-950/45 to-slate-950/75" />
          <div className="sc-ice-grid absolute inset-0 opacity-20" />
        </>
      )}

      {variant === 'desert' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/desert-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/55 via-amber-950/30 to-slate-950/75" />
        </>
      )}

      {variant === 'ocean' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/ocean-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/55 via-blue-950/35 to-slate-950/75" />
        </>
      )}

      {variant === 'volcano' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/volcano-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/60 via-red-950/30 to-slate-950/75" />
        </>
      )}

      {variant === 'sky' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/sky-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/60 via-indigo-950/35 to-slate-950/75" />
        </>
      )}

      {variant === 'cave' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/cave-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/60 via-slate-950/35 to-slate-950/75" />
        </>
      )}

      {variant === 'swamp' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/swamp-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/60 via-lime-950/35 to-slate-950/75" />
        </>
      )}

      {variant === 'tundra' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/tundra-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/60 via-slate-900/35 to-slate-950/75" />
        </>
      )}

      {variant === 'space' && (
        <>
          <div
            className="sc-animate-bg-pan absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/space-bg.jpg')" }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/60 via-violet-950/35 to-slate-950/75" />
        </>
      )}
    </div>
  );
}
