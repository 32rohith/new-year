import { RotateCcw, Sparkles } from 'lucide-react';
import React, { useEffect } from 'react';
import { formatTemplate, SiteConfig } from '../../config';
import { PrimaryButton } from '../PrimaryButton';

interface FinaleSceneProps {
  config: SiteConfig;
  onReplay: () => void;
  onLaunchFinaleVolley: () => void;
}

export const FinaleScene: React.FC<FinaleSceneProps> = ({
  config,
  onReplay,
  onLaunchFinaleVolley,
}) => {
  useEffect(() => {
    const t = window.setTimeout(onLaunchFinaleVolley, 400);
    return () => window.clearTimeout(t);
  }, [onLaunchFinaleVolley]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-7 px-7 py-12 text-center">
      <div className="anim-rise">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/28 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-200/90 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#ffd98e]" />
          <span>{config.previousYear} → {config.targetYear}</span>
        </span>
      </div>

      <div className="flex flex-col items-center gap-2.5 sm:gap-3">
        {config.finaleLines.map((line, idx) => (
          <p
            key={idx}
            className="anim-rise font-serif text-[32px] font-medium italic leading-[1.18] text-amber-50/84 sm:text-[42px]"
            style={{ animationDelay: `${220 + idx * 460}ms` }}
          >
            {line}
          </p>
        ))}

        <div
          className="anim-rise mt-5 flex flex-col items-center gap-3"
          style={{ animationDelay: `${420 + config.finaleLines.length * 460}ms` }}
        >
          <span className="h-[1px] w-20 bg-gradient-to-r from-transparent via-[#ffd98e] to-transparent" />
          <p className="text-glow-strong max-w-[460px] bg-gradient-to-r from-[#fff3d1] via-[#ffd382] to-[#f6a172] bg-clip-text font-serif text-[40px] font-semibold italic leading-[1.12] text-transparent sm:text-[54px]">
            {config.finaleSubline}
          </p>
          <p className="mt-1 text-[13.5px] tracking-wide text-amber-100/70">
            {formatTemplate(config.finaleClosing, config)}
          </p>
        </div>
      </div>

      <div
        className="anim-rise flex items-center justify-center pt-2"
        style={{ animationDelay: `${750 + config.finaleLines.length * 460}ms` }}
      >
        <PrimaryButton
          onClick={onReplay}
          icon={<RotateCcw className="h-4 w-4" strokeWidth={2.3} />}
        >
          Replay from start
        </PrimaryButton>
      </div>
    </div>
  );
};
