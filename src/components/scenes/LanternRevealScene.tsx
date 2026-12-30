import React, { useState } from 'react';
import { SiteConfig } from '../../config';
import { PrimaryButton } from '../PrimaryButton';

interface LanternRevealSceneProps {
  config: SiteConfig;
  onLanternLiftOff: () => void;
  onAscendComplete: () => void;
}

export const LanternRevealScene: React.FC<LanternRevealSceneProps> = ({
  config,
  onLanternLiftOff,
  onAscendComplete,
}) => {
  const [ascending, setAscending] = useState(false);

  const handleLaunch = () => {
    if (ascending) return;
    setAscending(true);
    onLanternLiftOff();
    // Wait for the lantern to rise gracefully upward before triggering firework transition
    window.setTimeout(() => {
      onAscendComplete();
    }, 1300);
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <div
        className={`flex flex-col items-center gap-2 transition-all duration-500 ${
          ascending ? '-translate-y-4 opacity-0' : 'opacity-100'
        }`}
      >
        <span className="anim-rise text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-200/72">
          JUST FOR YOU
        </span>
        <h2 className="anim-rise text-glow font-serif text-[40px] font-semibold italic leading-tight text-[#fff5e4] sm:text-[50px]">
          {config.lanternTitle}
        </h2>
        <p className="anim-rise max-w-[340px] text-[14.5px] text-amber-50/74">
          {config.lanternSubtitle}
        </p>
      </div>

      {/* Big central glowing lantern that rises up off the sky when CTA is clicked */}
      <button
        type="button"
        onClick={handleLaunch}
        aria-label="Send the glowing lantern up into the sky"
        className="relative flex h-[280px] w-[240px] cursor-pointer items-center justify-center focus:outline-none sm:h-[310px]"
      >
        {/* Warm glow behind lantern */}
        <div
          className={`pointer-events-none absolute h-56 w-56 rounded-full bg-[#ffb961]/35 blur-3xl transition-all duration-[1100ms] ${
            ascending ? '-translate-y-[45vh] scale-75 opacity-25' : 'scale-100 opacity-100'
          }`}
        />

        {/* Ascending wrapper */}
        <div
          className={`relative z-10 ${ascending ? '' : 'anim-float'}`}
          style={
            ascending
              ? { animation: 'lanternAscend 1.38s cubic-bezier(0.32, 0.04, 0.48, 1) forwards' }
              : undefined
          }
        >
          <svg
            viewBox="0 0 200 260"
            className="h-[250px] w-[192px] overflow-visible drop-shadow-[0_18px_38px_rgba(255,176,86,0.48)] sm:h-[275px] sm:w-[212px]"
          >
            <defs>
              <linearGradient id="lanternPaper" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffe7a8" />
                <stop offset="48%" stopColor="#f9b060" />
                <stop offset="88%" stopColor="#d96b38" />
                <stop offset="100%" stopColor="#a84128" />
              </linearGradient>
              <radialGradient id="innerFire" cx="50%" cy="68%" r="55%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="32%" stopColor="#ffe799" stopOpacity="0.95" />
                <stop offset="68%" stopColor="#ff9e4a" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#c94b2b" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Main lantern body */}
            <path
              d="M60 36 Q100 22 140 36 C168 72 174 128 144 196 L56 196 C26 128 32 72 60 36 Z"
              fill="url(#lanternPaper)"
              stroke="rgba(255, 243, 206, 0.58)"
              strokeWidth="1.4"
            />
            <path
              d="M60 36 Q100 22 140 36 C168 72 174 128 144 196 L56 196 C26 128 32 72 60 36 Z"
              fill="url(#innerFire)"
              opacity="0.92"
            />

            {/* Paper ribs */}
            <path
              d="M100 29 C84 82 82 136 86 196 M100 29 C116 82 118 136 114 196"
              stroke="rgba(160, 72, 28, 0.24)"
              strokeWidth="1.2"
              fill="none"
            />

            {/* Heart emblem */}
            <path
              d="M100 132 C100 132 72 114 72 96 C72 86 80 79 89 79 C95 79 98 83 100 87 C102 83 105 79 111 79 C120 79 128 86 128 96 C128 114 100 132 100 132 Z"
              fill="#fff8e8"
              opacity="0.9"
            />

            <ellipse cx="100" cy="36" rx="40" ry="6" fill="none" stroke="rgba(160, 74, 30, 0.45)" strokeWidth="2" />

            {/* Bamboo rim & flame */}
            <rect x="58" y="192" width="84" height="8" rx="4" fill="#5e2a1e" />
            <g className="anim-flame" style={{ transformOrigin: '100px 190px' }}>
              <path
                d="M100 156 C112 174 114 188 100 192 C86 188 88 174 100 156 Z"
                fill="#ffcf6e"
                opacity="0.94"
              />
              <path
                d="M100 166 C106 177 107 187 100 190 C93 187 94 177 100 166 Z"
                fill="#fffdf0"
              />
            </g>

            {/* Tassel */}
            <line x1="100" y1="200" x2="100" y2="226" stroke="#f6b974" strokeWidth="1.8" strokeDasharray="3 2" />
            <circle cx="100" cy="230" r="5" fill="#ffd98e" />
          </svg>

          {/* Falling golden ember sparks during liftoff */}
          {ascending && (
            <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className="absolute h-2 w-2 rounded-full bg-[#ffe6a8] shadow-[0_0_10px_#ffbe6b]"
                  style={
                    {
                      left: `${35 + (i % 6) * 6}%`,
                      '--ex': `${(i % 2 === 0 ? 1 : -1) * (8 + (i % 5) * 8)}px`,
                      animation: `emberTrail 900ms ease-out ${i * 65}ms infinite`,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}
        </div>
      </button>

      <div
        className={`transition-all duration-500 ${
          ascending ? 'translate-y-4 opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <PrimaryButton onClick={handleLaunch}>{config.lanternCta}</PrimaryButton>
      </div>
    </div>
  );
};
