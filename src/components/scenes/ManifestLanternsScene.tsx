import { RotateCcw, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { formatTemplate, ManifestMemory, SiteConfig } from '../../config';
import { PrimaryButton } from '../PrimaryButton';

interface ManifestLanternsSceneProps {
  config: SiteConfig;
  onNext: () => void;
}

const FallbackArtwork: React.FC<{ theme: ManifestMemory['fallbackTheme'] }> = ({ theme }) => {
  if (theme === 'starlit-road') {
    return (
      <svg viewBox="0 0 200 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="srSky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#12092b" />
            <stop offset="65%" stopColor="#2e185b" />
            <stop offset="100%" stopColor="#6a3a7a" />
          </linearGradient>
        </defs>
        <rect width="200" height="180" fill="url(#srSky2)" />
        <path d="M0 120 Q60 95 110 116 T200 110 L200 180 L0 180 Z" fill="#1b0e38" />
        <path d="M72 180 L94 118 L106 118 L138 180 Z" fill="#2c1d4c" />
        <line x1="100" y1="126" x2="100" y2="174" stroke="#ffd98e" strokeWidth="2" strokeDasharray="6 8" opacity="0.7" />
        {[
          [32, 34], [74, 24], [128, 42], [166, 26], [56, 72], [148, 76], [100, 18],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 2 === 0 ? 1.8 : 1.1} fill="#fff7df" opacity="0.88" />
        ))}
        <circle cx="152" cy="54" r="14" fill="#ffeec2" opacity="0.9" />
      </svg>
    );
  }

  if (theme === 'rooftop-fireworks') {
    return (
      <svg viewBox="0 0 200 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="rfSky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#140a30" />
            <stop offset="70%" stopColor="#3c1b64" />
            <stop offset="100%" stopColor="#94476e" />
          </linearGradient>
        </defs>
        <rect width="200" height="180" fill="url(#rfSky2)" />
        <g transform="translate(68 58)" stroke="#ffd98e" strokeWidth="1.8" strokeLinecap="round">
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1="0" y1="-6" x2="0" y2="-22" transform={`rotate(${i * 30})`} opacity="0.85" />
          ))}
        </g>
        <g transform="translate(138 46)" stroke="#ff9ec7" strokeWidth="1.5" strokeLinecap="round">
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={i} x1="0" y1="-4" x2="0" y2="-16" transform={`rotate(${i * 36})`} opacity="0.8" />
          ))}
        </g>
        <path
          d="M0 180 L0 132 L24 132 L24 118 L48 118 L48 138 L70 138 L70 108 L98 108 L98 134 L126 134 L126 122 L152 122 L152 140 L176 140 L176 116 L200 116 L200 180 Z"
          fill="#15092b"
        />
        <rect x="78" y="118" width="4" height="6" fill="#ffd98e" opacity="0.7" />
        <rect x="86" y="130" width="4" height="6" fill="#ffd98e" opacity="0.6" />
        <rect x="134" y="130" width="4" height="6" fill="#ffd98e" opacity="0.7" />
      </svg>
    );
  }

  // Default: lantern-lake
  return (
    <svg viewBox="0 0 200 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="llSky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b0d42" />
          <stop offset="56%" stopColor="#4c236d" />
          <stop offset="100%" stopColor="#e89a6a" />
        </linearGradient>
      </defs>
      <rect width="200" height="126" fill="url(#llSky2)" />
      <rect y="124" width="200" height="56" fill="#211044" />
      <circle cx="150" cy="42" r="14" fill="#fff4d6" opacity="0.92" />
      {[
        [44, 52, 1], [86, 70, 0.85], [116, 48, 0.9], [66, 94, 0.7], [164, 80, 0.75],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <circle cx="0" cy="0" r="11" fill="#ffc875" opacity="0.28" />
          <rect x="-5" y="-6" width="10" height="13" rx="3" fill="#ffd98e" />
        </g>
      ))}
      <ellipse cx="150" cy="140" rx="16" ry="2.5" fill="#ffe6ad" opacity="0.4" />
    </svg>
  );
};

/** Tall cylindrical peach-pink & warm golden-cream lantern with coral heart & hanging cream heart charm */
const HeartCylLantern: React.FC = () => (
  <svg
    viewBox="0 0 180 280"
    className="h-[215px] w-[142px] overflow-visible drop-shadow-[0_0_34px_rgba(255,190,130,0.48)] sm:h-[235px] sm:w-[154px]"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cylPeachGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ff9b8e" />
        <stop offset="34%" stopColor="#ffbfa2" />
        <stop offset="68%" stopColor="#ffe7b8" />
        <stop offset="100%" stopColor="#fff7d9" />
      </linearGradient>
      <radialGradient id="cylInnerGlow" cx="50%" cy="76%" r="58%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="48%" stopColor="#ffeaa8" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#ff9c8e" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="cylSideShade" cx="50%" cy="50%" r="55%">
        <stop offset="68%" stopColor="#000000" stopOpacity="0" />
        <stop offset="100%" stopColor="#b0494f" stopOpacity="0.22" />
      </radialGradient>
      <radialGradient id="charmGlow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#fffdf2" />
        <stop offset="70%" stopColor="#ffefc2" />
        <stop offset="100%" stopColor="#ffd791" />
      </radialGradient>
    </defs>

    {/* Tall cylindrical body */}
    <rect x="26" y="18" width="128" height="172" rx="4" fill="url(#cylPeachGold)" />
    <rect x="26" y="18" width="128" height="172" rx="4" fill="url(#cylInnerGlow)" />
    <rect x="26" y="18" width="128" height="172" rx="4" fill="url(#cylSideShade)" />

    {/* Soft watercolor warm clouds inside paper */}
    <circle cx="52" cy="54" r="24" fill="#ff8d88" opacity="0.22" />
    <circle cx="122" cy="68" r="28" fill="#ff9e8e" opacity="0.2" />
    <circle cx="92" cy="142" r="34" fill="#fff8d6" opacity="0.34" />

    {/* Subtle top ellipse rim */}
    <ellipse cx="90" cy="18" rx="64" ry="5" fill="#ffd2be" opacity="0.55" />
    <rect x="26" y="186" width="128" height="4" rx="2" fill="#fff9e8" opacity="0.88" />

    {/* Coral-pink heart emblem with tiny glossy arc */}
    <g transform="translate(74 88) scale(1.25)">
      <path
        d="M0 16 C0 16 -22 2 -22 -12 C-22 -21 -14 -27 -6 -27 C-2 -27 0 -24 0 -21 C0 -24 2 -27 6 -27 C14 -27 22 -21 22 -12 C22 2 0 16 0 16 Z"
        fill="#f06e79"
      />
      <path
        d="M-12 -15 C-11 -20 -6 -22 -2 -20"
        fill="none"
        stroke="#ffe5e5"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.82"
      />
    </g>

    {/* Little coral sparkles & dots */}
    <path d="M114 76 L116 82 L122 84 L116 86 L114 92 L112 86 L106 84 L112 82 Z" fill="#f27982" opacity="0.85" />
    <path d="M104 128 L106 133 L111 135 L106 137 L104 142 L102 137 L97 135 L102 133 Z" fill="#f27982" opacity="0.8" />
    <circle cx="122" cy="112" r="2.6" fill="#f27982" opacity="0.7" />
    <circle cx="102" cy="60" r="2" fill="#f27982" opacity="0.65" />

    {/* Hanging wooden/gold stem */}
    <rect x="87" y="190" width="6" height="36" rx="2" fill="#d8b57c" opacity="0.92" />

    {/* Glowing cream heart charm hanging below */}
    <g
      style={{
        filter: 'drop-shadow(0 0 14px rgba(255, 232, 168, 0.85))',
      }}
    >
      <path
        d="M90 264 C90 264 62 246 62 229 C62 219 70 212 79 212 C84 212 88 215 90 220 C92 215 96 212 101 212 C110 212 118 219 118 229 C118 246 90 264 90 264 Z"
        fill="url(#charmGlow)"
      />
    </g>
  </svg>
);

const STACK_OFFSETS = [
  { x: '0px', y: '88px', r: '0deg' },
  { x: '0px', y: '0px', r: '0deg' },
  { x: '0px', y: '-88px', r: '0deg' },
];

type DeliveryPhase = 'rising' | 'floating' | 'ascending';

export const ManifestLanternsScene: React.FC<ManifestLanternsSceneProps> = ({
  config,
  onNext,
}) => {
  const memories = config.manifestMemories.slice(0, 3);
  const [runId, setRunId] = useState(1);
  // Which lantern is currently active (0, 1, 2), or null once all 3 have finished
  const [activeIdx, setActiveIdx] = useState<number | null>(0);
  const [phase, setPhase] = useState<DeliveryPhase>('rising');
  // Indices of Polaroids that have dropped down & layered onto the stack
  const [stackedCount, setStackedCount] = useState(0);
  const [selected, setSelected] = useState<ManifestMemory | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Automatic 3-lantern choreography:
  // Each lantern rises up carrying its pic -> holds -> lantern lifts away upward & its pic stays down layered on the previous ones
  useEffect(() => {
    setActiveIdx(0);
    setPhase('rising');
    setStackedCount(0);

    const timers: number[] = [];
    const perLanternMs = 3100;

    memories.forEach((_, idx) => {
      const tStart = idx * perLanternMs;

      timers.push(
        window.setTimeout(() => {
          setActiveIdx(idx);
          setPhase('rising');
        }, tStart)
      );

      // Lantern pauses gently showing itself + its photo
      timers.push(
        window.setTimeout(() => {
          setPhase('floating');
        }, tStart + 820)
      );

      // Lantern detaches and floats upward while photo drops down onto stack!
      timers.push(
        window.setTimeout(() => {
          setPhase('ascending');
          setStackedCount(idx + 1);
        }, tStart + 1850)
      );
    });

    // Finish cleanly once the 3rd lantern has floated off
    timers.push(
      window.setTimeout(() => {
        setActiveIdx(null);
      }, memories.length * perLanternMs + 200)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [runId, memories.length]);

  const activeMemory = activeIdx !== null ? memories[activeIdx] : null;
  const allDone = stackedCount >= memories.length && activeIdx === null;

  const renderPhoto = (mem: ManifestMemory) => {
    const hasPhoto = Boolean(mem.imageUrl.trim()) && !failedImages[mem.id];
    return hasPhoto ? (
      <img
        src={mem.imageUrl}
        alt={mem.caption}
        onError={() => setFailedImages((prev) => ({ ...prev, [mem.id]: true }))}
        className="h-full w-full object-cover"
      />
    ) : (
      <FallbackArtwork theme={mem.fallbackTheme} />
    );
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-5 pb-8 pt-12 text-center sm:pt-14">
      {/* Header matching the reference: uppercase eyebrow + bold white + golden italic year */}
      <div className="anim-rise relative z-20 flex flex-col items-center gap-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ffd98e]/88">
          {formatTemplate(config.manifestEyebrow, config)}
        </span>
        <h2 className="text-[31px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-[44px]">
          {config.manifestTitle}{' '}
          <span className="text-glow font-serif text-[37px] font-semibold italic text-[#f5ca74] sm:text-[50px]">
            {formatTemplate(config.manifestSubtitle, config)}
          </span>
        </h2>
      </div>

      {/* Upper sky delivery stage — collapses smoothly once all 3 have landed so the stack centers cleanly */}
      <div
        className={`relative z-10 flex w-full items-center justify-center transition-all duration-700 ease-out ${
          allDone ? 'h-0 overflow-hidden opacity-0' : 'h-[220px] sm:h-[240px]'
        }`}
      >
        {activeMemory && (
          <div
            key={`lantern-${activeIdx}-${runId}`}
            className="flex flex-col items-center"
            style={{
              animation:
                phase === 'rising'
                  ? 'manifestLanternRiseIn 820ms cubic-bezier(0.22, 1, 0.36, 1) forwards'
                  : phase === 'ascending'
                  ? 'manifestLanternExitUp 1150ms cubic-bezier(0.32, 0.04, 0.48, 1) forwards'
                  : 'gentleFloat 2.8s ease-in-out infinite',
            }}
          >
            <div className="scale-[0.82] sm:scale-90">
              <HeartCylLantern />
            </div>

            {/* Photo rides right underneath the lantern before detaching onto the vertical stack */}
            {phase !== 'ascending' && (
              <div className="-mt-6 flex flex-col items-center">
                <div className="h-2.5 w-[1.5px] bg-amber-200/70" />
                <div className="w-[88px] rounded-[4px] bg-[#fcf6eb] p-1.5 pb-2.5 shadow-[0_14px_30px_-8px_rgba(8,2,24,0.85)]">
                  <div className="h-[66px] w-full overflow-hidden rounded-[2px] bg-[#1a0d38]">
                    {renderPhoto(activeMemory)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Centered vertical Y-axis Polaroid stack (one down, next layered right above it) */}
      <div className="relative z-20 my-auto flex h-[320px] w-full max-w-[340px] items-center justify-center sm:h-[340px]">
        {memories.slice(0, stackedCount).map((mem, idx) => {
          const offset = STACK_OFFSETS[idx % STACK_OFFSETS.length];
          return (
            <button
              key={`stack-${mem.id}-${runId}`}
              type="button"
              onClick={() => setSelected(mem)}
              aria-label={`View ${mem.caption}`}
              className="group absolute w-[132px] cursor-pointer rounded-[6px] bg-[#fcf6eb] p-2 pb-4 shadow-[0_20px_44px_-12px_rgba(8,2,24,0.88),0_0_24px_rgba(255,217,142,0.16)] transition-transform duration-300 hover:z-40 hover:scale-105 focus:outline-none sm:w-[144px]"
              style={
                {
                  '--px': offset.x,
                  '--py': offset.y,
                  '--pr': offset.r,
                  zIndex: 10 + idx,
                  animation: 'polaroidSettleDrop 820ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
                } as React.CSSProperties
              }
            >
              <div className="h-[96px] w-full overflow-hidden rounded-[3px] bg-[#1a0d38] sm:h-[104px]">
                {renderPhoto(mem)}
              </div>
              <p className="mt-1.5 truncate font-serif text-[12px] font-semibold italic leading-tight text-[#2b1a3d]">
                {mem.caption}
              </p>
            </button>
          );
        })}
      </div>

      {/* Actions */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-3 pt-2">
        {allDone && (
          <button
            type="button"
            onClick={() => setRunId((r) => r + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/30 bg-[#1d0f42]/75 px-4 py-2.5 text-[12.5px] font-medium text-amber-100/90 backdrop-blur-md transition hover:border-amber-200/55"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay lanterns</span>
          </button>
        )}
        <PrimaryButton onClick={onNext}>{config.manifestCta}</PrimaryButton>
      </div>

      {/* Lightbox when tapping any stacked Polaroid */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090418]/78 p-5 backdrop-blur-md"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="anim-page relative w-full max-w-[330px] rounded-[10px] bg-[#fcf6eb] p-4 pb-6 shadow-[0_30px_80px_-10px_rgba(0,0,0,0.9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close photo"
              className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full border border-amber-200/50 bg-[#1e1044] text-amber-100 shadow-lg"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="h-[260px] w-full overflow-hidden rounded-[6px] bg-[#1a0d38]">
              {renderPhoto(selected)}
            </div>
            <p className="mt-3 text-center text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#9b6c4a]">
              {selected.tag}
            </p>
            <p className="mt-1 text-center font-serif text-[23px] font-semibold italic leading-tight text-[#2b1a3d]">
              {selected.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
