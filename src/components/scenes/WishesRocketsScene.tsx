import { RotateCcw } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { SiteConfig } from '../../config';
import { PrimaryButton } from '../PrimaryButton';

interface WishesRocketsSceneProps {
  config: SiteConfig;
  onBurstAt: (xRatio: number, yRatio: number, color: string) => void;
  onNext: () => void;
}

const OrnateGoldDefs: React.FC = () => (
  <defs>
    {/* Rich metallic gold gradient for collars, bow & ornaments */}
    <linearGradient id="goldBand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#9d6d1f" />
      <stop offset="22%" stopColor="#f5c96b" />
      <stop offset="48%" stopColor="#fff1b8" />
      <stop offset="76%" stopColor="#df9f3c" />
      <stop offset="100%" stopColor="#8a5a14" />
    </linearGradient>

    <linearGradient id="goldBow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#ffeaa4" />
      <stop offset="45%" stopColor="#e5b353" />
      <stop offset="100%" stopColor="#a97422" />
    </linearGradient>

    {/* Cylindrical royal purple body & cone */}
    <linearGradient id="purpleCyl" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#35195e" />
      <stop offset="26%" stopColor="#6c3a9f" />
      <stop offset="50%" stopColor="#8a50be" />
      <stop offset="78%" stopColor="#562987" />
      <stop offset="100%" stopColor="#2a124d" />
    </linearGradient>
    <linearGradient id="purpleCone" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#3e1d6b" />
      <stop offset="40%" stopColor="#7d46b2" />
      <stop offset="78%" stopColor="#532682" />
      <stop offset="100%" stopColor="#2a124d" />
    </linearGradient>

    {/* Cylindrical magenta / rose body & cone */}
    <linearGradient id="magentaCyl" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#6a1b43" />
      <stop offset="26%" stopColor="#bf3b71" />
      <stop offset="50%" stopColor="#de5c8f" />
      <stop offset="78%" stopColor="#a12c5c" />
      <stop offset="100%" stopColor="#521231" />
    </linearGradient>
    <linearGradient id="magentaCone" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#761f49" />
      <stop offset="42%" stopColor="#cf497f" />
      <stop offset="78%" stopColor="#992857" />
      <stop offset="100%" stopColor="#4f102f" />
    </linearGradient>

    {/* Candy-striped stick patterns */}
    <pattern id="stripePurple" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="12" height="12" fill="#4b2377" />
      <rect width="5" height="12" fill="#f3cb74" />
    </pattern>
    <pattern id="stripeMagenta" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="12" height="12" fill="#8b2651" />
      <rect width="5" height="12" fill="#f3cb74" />
    </pattern>

    {/* Diagonal gold stripes clip for right rocket */}
    <clipPath id="rightBodyClip">
      <rect x="0" y="56" width="54" height="92" rx="2" />
    </clipPath>
  </defs>
);

const Star5: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const ang = (i * Math.PI) / 5 - Math.PI / 2;
    pts.push(`${cx + Math.cos(ang) * rad},${cy + Math.sin(ang) * rad}`);
  }
  return <polygon points={pts.join(' ')} fill="url(#goldBow)" />;
};

const Starburst: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <g transform={`translate(${cx} ${cy})`}>
    {Array.from({ length: 14 }).map((_, i) => (
      <line
        key={i}
        x1="0"
        y1="0"
        x2="0"
        y2={i % 2 === 0 ? -r : -r * 0.62}
        stroke="#ffe8a8"
        strokeWidth={i % 2 === 0 ? 1.5 : 0.9}
        strokeLinecap="round"
        transform={`rotate(${(i * 360) / 14})`}
      />
    ))}
    <circle cx="0" cy="0" r={r * 0.24} fill="#fff9e2" />
  </g>
);

const RocketItem: React.FC<{
  variant: 'left' | 'center' | 'right';
  ignited: boolean;
}> = ({ variant, ignited }) => {
  const isCenter = variant === 'center';
  const isRight = variant === 'right';
  const coneFill = isCenter ? 'url(#magentaCone)' : 'url(#purpleCone)';
  const bodyFill = isCenter ? 'url(#magentaCyl)' : 'url(#purpleCyl)';
  const stickFill = isCenter ? 'url(#stripeMagenta)' : 'url(#stripePurple)';

  return (
    <svg
      viewBox="-14 -6 82 260"
      className="h-[225px] w-[72px] overflow-visible sm:h-[250px] sm:w-[80px]"
      style={{
        filter: ignited
          ? 'drop-shadow(0 0 22px rgba(255, 217, 130, 0.9))'
          : 'drop-shadow(0 14px 24px rgba(10, 3, 28, 0.65))',
      }}
    >
      {/* Candy-striped wooden stick */}
      <rect x="23" y="150" width="8" height="104" rx="4" fill={stickFill} />

      {/* Delicate dark gold fuse */}
      <path
        d="M12 152 Q6 168 12 178"
        fill="none"
        stroke="#d8a84a"
        strokeWidth="1.4"
        strokeDasharray="2 2"
        opacity="0.85"
      />

      {/* Exhaust flame when launched */}
      {ignited && (
        <g className="anim-flame" style={{ transformOrigin: '27px 152px' }}>
          <path d="M13 152 L27 222 L41 152 Z" fill="#ffb84d" opacity="0.92" />
          <path d="M19 152 L27 202 L35 152 Z" fill="#fff4c4" />
        </g>
      )}

      {/* Pointed cone nose */}
      <path d="M27 2 L2 52 L52 52 Z" fill={coneFill} />

      {/* Cylinder body */}
      <rect x="0" y="56" width="54" height="92" rx="2" fill={bodyFill} />

      {/* Variant-specific ornate pattern */}
      {variant === 'left' && (
        <g opacity="0.95">
          <Star5 cx={13} cy={78} r={5.4} />
          <Star5 cx={38} cy={88} r={4.6} />
          <Star5 cx={21} cy={104} r={4.2} />
          <Star5 cx={42} cy={116} r={5.8} />
          <Star5 cx={14} cy={128} r={4.8} />
          <Star5 cx={31} cy={136} r={3.6} />
        </g>
      )}

      {variant === 'center' && (
        <g>
          <Starburst cx={22} cy={92} r={16} />
          <Starburst cx={37} cy={124} r={10.5} />
        </g>
      )}

      {variant === 'right' && (
        <g clipPath="url(#rightBodyClip)" opacity="0.92">
          {[-24, 0, 24, 48, 72, 96].map((offset) => (
            <polygon
              key={offset}
              points={`-12,${56 + offset} 66,${36 + offset} 66,${46 + offset} -12,${66 + offset}`}
              fill="url(#goldBand)"
            />
          ))}
        </g>
      )}

      {/* Glossy cylindrical highlight */}
      <rect x="10" y="56" width="9" height="92" fill="rgba(255,255,255,0.12)" />

      {/* Top & bottom metallic gold bands */}
      <rect x="-2" y="48" width="58" height="12" rx="3" fill="url(#goldBand)" />
      <rect x="-2" y="143" width="58" height="11" rx="3" fill="url(#goldBand)" />

      {/* Subtle spark on fuse tip */}
      {!ignited && isRight && (
        <circle cx="12" cy="178" r="2.2" fill="#ffe89c" opacity="0.8" />
      )}
    </svg>
  );
};

export const WishesRocketsScene: React.FC<WishesRocketsSceneProps> = ({
  config,
  onBurstAt,
  onNext,
}) => {
  const [runId, setRunId] = useState(1);
  const [launched, setLaunched] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [activeHeadlineIdx, setActiveHeadlineIdx] = useState<number | null>(null);
  const [sequenceDone, setSequenceDone] = useState(false);

  const burstRef = useRef(onBurstAt);
  burstRef.current = onBurstAt;

  useEffect(() => {
    setLaunched([false, false, false]);
    setActiveHeadlineIdx(null);
    setSequenceDone(false);

    const timers: number[] = [];
    const burstCoords: Array<[number, number, string]> = [
      [0.34, 0.28, '#c8a6ff'], // Left purple rocket
      [0.5, 0.24, '#ff7fb0'],  // Center magenta rocket
      [0.66, 0.28, '#ffd98e'], // Right purple-gold rocket
    ];

    const stepMs = 3100; // Clean unhurried launch -> burst -> headline -> fade -> next rocket

    config.wishes.forEach((_wish, idx) => {
      const startAt = 550 + idx * stepMs;

      // 1. Ignite & fire rocket upward
      timers.push(
        window.setTimeout(() => {
          setLaunched((prev) => {
            const next: [boolean, boolean, boolean] = [...prev];
            next[idx] = true;
            return next;
          });
        }, startAt)
      );

      // 2. Burst into fireworks & show ONLY this headline
      timers.push(
        window.setTimeout(() => {
          const [bx, by, col] = burstCoords[idx];
          burstRef.current(bx, by, col);
          setActiveHeadlineIdx(idx);
        }, startAt + 840)
      );

      // 3. Disappear headline before next rocket fires up
      timers.push(
        window.setTimeout(() => {
          setActiveHeadlineIdx((curr) => (curr === idx ? null : curr));
        }, startAt + 2860)
      );
    });

    // Mark sequence complete after all 3 rockets have fired & faded
    timers.push(
      window.setTimeout(() => {
        setSequenceDone(true);
      }, 550 + config.wishes.length * stepMs - 100)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [runId, config.wishes]);

  const activeWish = activeHeadlineIdx !== null ? config.wishes[activeHeadlineIdx] : null;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pb-8 pt-16 text-center">
      {/* Upper sky stage — ONLY the current firework's headline appears here, then fades away */}
      <div className="relative z-10 flex min-h-[220px] w-full max-w-[600px] flex-1 flex-col items-center justify-center">
        {activeWish ? (
          <h2
            key={`${activeWish.id}-${runId}`}
            className="text-glow-strong px-2 font-serif text-[40px] font-semibold italic leading-[1.12] text-[#fff6e6] sm:text-[58px]"
            style={{
              animation: 'headlineBloomCycle 2020ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
              textShadow: `0 0 34px ${activeWish.accent}aa, 0 4px 20px rgba(18, 9, 43, 0.85)`,
            }}
          >
            {activeWish.title}
          </h2>
        ) : sequenceDone ? (
          <div className="anim-rise flex flex-col items-center gap-3">
            <h2 className="text-glow font-serif text-[36px] font-semibold italic leading-tight text-[#ffe5ac] sm:text-[48px]">
              {config.wishesTitle}
            </h2>
            <p className="max-w-[340px] text-[14px] text-amber-50/72">
              All three wishes lit up the sky for you.
            </p>
          </div>
        ) : (
          <p className="anim-rise text-[12px] font-medium uppercase tracking-[0.26em] text-amber-200/55">
            {config.wishesEyebrow}
          </p>
        )}
      </div>

      {/* Ornate 3-Rocket Bouquet tied with a golden bow at the bottom */}
      <div className="relative z-10 flex flex-col items-center gap-5">
        <div className="relative flex h-[270px] w-[260px] items-end justify-center sm:h-[292px]">
          {/* Shared SVG gradient defs — 1x1 invisible keeps Safari/Firefox happy */}
          <svg width="1" height="1" className="pointer-events-none absolute opacity-0" aria-hidden="true">
            <OrnateGoldDefs />
          </svg>

          {/* Left rocket (purple + gold stars) — fanned from the center bow knot */}
          <div
            key={`left-${runId}`}
            className="absolute bottom-3 left-1/2 -ml-[36px] origin-bottom sm:-ml-[40px]"
            style={
              launched[0]
                ? {
                    animation: 'rocketShootLeft 900ms cubic-bezier(0.32, 0.04, 0.45, 1) forwards',
                  }
                : { transform: 'rotate(-20deg)' }
            }
          >
            <RocketItem variant="left" ignited={launched[0]} />
          </div>

          {/* Center rocket (magenta + golden starbursts) */}
          <div
            key={`center-${runId}`}
            className="absolute bottom-7 left-1/2 z-10 -ml-[36px] origin-bottom sm:-ml-[40px]"
            style={
              launched[1]
                ? {
                    animation: 'rocketShootUp 900ms cubic-bezier(0.32, 0.04, 0.45, 1) forwards',
                  }
                : undefined
            }
          >
            <RocketItem variant="center" ignited={launched[1]} />
          </div>

          {/* Right rocket (purple + diagonal gold stripes) — fanned from the center bow knot */}
          <div
            key={`right-${runId}`}
            className="absolute bottom-3 left-1/2 -ml-[36px] origin-bottom sm:-ml-[40px]"
            style={
              launched[2]
                ? {
                    animation: 'rocketShootRight 900ms cubic-bezier(0.32, 0.04, 0.45, 1) forwards',
                  }
                : { transform: 'rotate(20deg)' }
            }
          >
            <RocketItem variant="right" ignited={launched[2]} />
          </div>

          {/* Shiny Golden Ribbon Bow tied directly across the three crossed sticks */}
          <svg
            viewBox="0 0 130 62"
            className="pointer-events-none relative z-20 mb-2 h-[54px] w-[116px] drop-shadow-[0_6px_14px_rgba(12,4,30,0.65)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="bowLoopGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff0b5" />
                <stop offset="48%" stopColor="#e5b353" />
                <stop offset="100%" stopColor="#a06a1c" />
              </linearGradient>
              <linearGradient id="bowKnotGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9c6b1c" />
                <stop offset="45%" stopColor="#fff1b8" />
                <stop offset="100%" stopColor="#8d5c16" />
              </linearGradient>
            </defs>
            {/* Left bow loop */}
            <path
              d="M65 28 C44 6, 12 8, 12 28 C12 45, 42 44, 65 32 Z"
              fill="url(#bowLoopGrad)"
            />
            {/* Right bow loop */}
            <path
              d="M65 28 C86 6, 118 8, 118 28 C118 45, 88 44, 65 32 Z"
              fill="url(#bowLoopGrad)"
            />
            {/* Left ribbon tail */}
            <path d="M60 32 L38 58 L50 58 L65 36 Z" fill="url(#bowLoopGrad)" />
            {/* Right ribbon tail */}
            <path d="M70 32 L92 58 L80 58 L65 36 Z" fill="url(#bowLoopGrad)" />
            {/* Center knot */}
            <ellipse cx="65" cy="30" rx="10" ry="9" fill="url(#bowKnotGrad)" />
          </svg>
        </div>

        {/* Bottom action buttons */}
        <div
          className={`flex flex-wrap items-center justify-center gap-3 transition-all duration-500 ${
            sequenceDone ? 'translate-y-0 opacity-100' : 'opacity-75 hover:opacity-100'
          }`}
        >
          {sequenceDone && (
            <button
              type="button"
              onClick={() => setRunId((r) => r + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/30 bg-[#1d0f42]/75 px-4 py-2.5 text-[12.5px] font-medium text-amber-100/90 backdrop-blur-md transition hover:border-amber-200/55"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Launch again</span>
            </button>
          )}
          <PrimaryButton onClick={onNext}>{config.wishesCta}</PrimaryButton>
        </div>
      </div>
    </div>
  );
};
