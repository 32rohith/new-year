import { Sparkles } from 'lucide-react';
import React from 'react';
import { SiteConfig } from '../../config';
import { PrimaryButton } from '../PrimaryButton';

interface HeroSceneProps {
  config: SiteConfig;
  onNext: () => void;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ config, onNext }) => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-7 px-6 py-12 text-center">
      {/* Eyebrow + Celestial Year Crest */}
      <div className="anim-rise flex flex-col items-center gap-5" style={{ animationDelay: '80ms' }}>
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-200/95 backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-[#ffd98e]" />
          <span>FROM {config.senderName.toUpperCase()}</span>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute h-44 w-44 rounded-full bg-amber-300/15 blur-3xl" />
          <svg
            viewBox="0 0 180 180"
            className="h-36 w-36 drop-shadow-[0_0_26px_rgba(255,217,142,0.45)] sm:h-40 sm:w-40"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff2cf" />
                <stop offset="50%" stopColor="#ffd27e" />
                <stop offset="100%" stopColor="#f6a96b" />
              </linearGradient>
            </defs>
            <circle
              cx="90"
              cy="90"
              r="72"
              fill="none"
              stroke="url(#crestGold)"
              strokeWidth="1"
              strokeDasharray="3 7"
              opacity="0.65"
            />
            <circle
              cx="90"
              cy="90"
              r="58"
              fill="rgba(255, 217, 142, 0.06)"
              stroke="url(#crestGold)"
              strokeWidth="1.2"
              opacity="0.55"
            />
            <path
              d="M98 48 A26 26 0 1 0 116 92 A20 20 0 1 1 98 48 Z"
              fill="url(#crestGold)"
              opacity="0.92"
            />
            <path
              d="M114 55 L116.5 61.5 L123 64 L116.5 66.5 L114 73 L111.5 66.5 L105 64 L111.5 61.5 Z"
              fill="#fff7e2"
            />
            <text
              x="90"
              y="128"
              textAnchor="middle"
              fill="url(#crestGold)"
              fontSize="26"
              fontWeight="600"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontStyle="italic"
              letterSpacing="3"
            >
              {config.targetYear}
            </text>
          </svg>
        </div>
      </div>

      {/* Headline & Intro */}
      <div className="flex flex-col items-center gap-4">
        <h1
          className="anim-rise text-glow text-[36px] font-bold leading-[1.12] tracking-[-0.02em] text-[#fff8ee] sm:text-[48px]"
          style={{ animationDelay: '220ms' }}
        >
          Happy New Year,
          <span className="mt-1 block bg-gradient-to-r from-[#fff0c9] via-[#ffd385] to-[#f7a872] bg-clip-text font-serif text-[56px] font-semibold italic leading-[1.02] tracking-normal text-transparent sm:text-[72px]">
            {config.recipientName}
          </span>
        </h1>

        <p
          className="anim-rise max-w-[420px] text-[15px] leading-relaxed text-amber-50/78 sm:text-[16.5px]"
          style={{ animationDelay: '380ms' }}
        >
          {config.heroSubtitle}
        </p>
      </div>

      {/* Primary CTA */}
      <div className="anim-rise pt-2" style={{ animationDelay: '520ms' }}>
        <PrimaryButton onClick={onNext}>{config.heroCta}</PrimaryButton>
      </div>
    </div>
  );
};
