import { Sparkles } from 'lucide-react';
import React, { useEffect } from 'react';
import { formatTemplate, SiteConfig } from '../../config';
import { PrimaryButton } from '../PrimaryButton';

interface ToastSceneProps {
  config: SiteConfig;
  onClink: () => void;
  onNext: () => void;
}

const ChampagneFlute: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    viewBox="0 0 84 220"
    className="h-[196px] w-[76px] overflow-visible drop-shadow-[0_14px_24px_rgba(255,205,130,0.3)] sm:h-[218px] sm:w-[86px]"
  >
    <defs>
      <linearGradient id={`glass-${side}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="rgba(255,248,235,0.46)" />
        <stop offset="30%" stopColor="rgba(255,255,255,0.12)" />
        <stop offset="78%" stopColor="rgba(255,235,200,0.28)" />
        <stop offset="100%" stopColor="rgba(255,245,220,0.52)" />
      </linearGradient>
      <linearGradient id={`champagne-${side}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff0b8" />
        <stop offset="48%" stopColor="#ffd173" />
        <stop offset="100%" stopColor="#e5974f" />
      </linearGradient>
    </defs>

    <path
      d="M20 56 C20 96, 26 118, 42 122 C58 118, 64 96, 64 56 Z"
      fill={`url(#champagne-${side})`}
      opacity="0.92"
    />
    <ellipse cx="42" cy="56" rx="22" ry="4.5" fill="#fff7dc" opacity="0.95" />
    <path
      d="M17 20 L67 20 C67 74, 62 118, 42 126 C22 118, 17 74, 17 20 Z"
      fill={`url(#glass-${side})`}
      stroke="rgba(255, 244, 224, 0.72)"
      strokeWidth="1.8"
    />
    <ellipse
      cx="42"
      cy="20"
      rx="25"
      ry="5"
      fill="rgba(255,255,255,0.12)"
      stroke="rgba(255,245,224,0.8)"
      strokeWidth="1.5"
    />
    <path
      d="M25 26 C25 62, 28 96, 35 112"
      stroke="rgba(255,255,255,0.65)"
      strokeWidth="2.6"
      strokeLinecap="round"
      fill="none"
    />
    <rect x="39.5" y="125" width="5" height="72" rx="2" fill="rgba(255,244,224,0.62)" />
    <ellipse
      cx="42"
      cy="199"
      rx="24"
      ry="6"
      fill="rgba(255,242,216,0.34)"
      stroke="rgba(255,244,224,0.75)"
      strokeWidth="1.5"
    />
  </svg>
);

export const ToastScene: React.FC<ToastSceneProps> = ({ config, onClink, onNext }) => {
  useEffect(() => {
    const t = window.setTimeout(onClink, 820);
    return () => window.clearTimeout(t);
  }, [onClink]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-6 px-6 py-12 text-center">
      <div className="anim-rise">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-200/80">
          <Sparkles className="h-3.5 w-3.5 text-[#ffd98e]" />
          {config.toastEyebrow}
        </span>
      </div>

      {/* Animated clinking champagne flutes */}
      <div className="relative flex flex-col items-center">
        <div className="relative flex h-[235px] w-[260px] items-center justify-center">
          <div className="pointer-events-none absolute h-52 w-52 rounded-full bg-[#ffc978]/25 blur-3xl" />

          {/* Rising champagne bubbles */}
          <div className="pointer-events-none absolute inset-x-0 top-6 h-24">
            {Array.from({ length: 12 }).map((_, idx) => (
              <span
                key={idx}
                className="absolute bottom-2 rounded-full bg-[#fff3cb]"
                style={
                  {
                    width: `${3 + (idx % 3) * 2}px`,
                    height: `${3 + (idx % 3) * 2}px`,
                    left: `${36 + (idx % 7) * 4.5}%`,
                    '--drift': `${(idx % 2 === 0 ? 1 : -1) * (6 + (idx % 4) * 3)}px`,
                    animation: `bubbleRise ${1.8 + (idx % 4) * 0.4}s ease-out ${idx * 0.18}s infinite`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div
            className="relative z-10 -mr-4"
            style={{
              transformOrigin: 'center bottom',
              animation: 'clinkLeft 1.65s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
          >
            <ChampagneFlute side="left" />
          </div>

          <div
            className="relative z-10 -ml-4"
            style={{
              transformOrigin: 'center bottom',
              animation: 'clinkRight 1.65s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
          >
            <ChampagneFlute side="right" />
          </div>

          <div
            className="pointer-events-none absolute left-1/2 top-[34%] z-20"
            style={{ animation: 'clinkBurst 1.65s ease-out forwards' }}
          >
            <svg viewBox="0 0 80 80" className="h-16 w-16 drop-shadow-[0_0_16px_rgba(255,235,175,0.95)]">
              <path
                d="M40 4 L46 34 L76 40 L46 46 L40 76 L34 46 L4 40 L34 34 Z"
                fill="#fff6dc"
              />
            </svg>
          </div>
        </div>

        <h2
          className="anim-rise text-glow-strong mt-4 max-w-[440px] font-serif text-[34px] font-semibold italic leading-[1.18] text-[#fff6e6] sm:text-[44px]"
          style={{ animationDelay: '360ms' }}
        >
          {formatTemplate(config.toastHeadline, config)}
        </h2>
        <p
          className="anim-rise mt-3 max-w-[380px] text-[14.5px] leading-relaxed text-amber-50/76"
          style={{ animationDelay: '540ms' }}
        >
          {formatTemplate(config.toastSubline, config)}
        </p>
      </div>

      <div className="anim-rise pt-2" style={{ animationDelay: '680ms' }}>
        <PrimaryButton onClick={onNext}>{config.toastCta}</PrimaryButton>
      </div>
    </div>
  );
};
