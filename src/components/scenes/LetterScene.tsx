import { Feather, RotateCcw } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { formatTemplate, SiteConfig } from '../../config';
import { PrimaryButton } from '../PrimaryButton';

interface LetterSceneProps {
  config: SiteConfig;
  onNext: () => void;
}

interface TypedLine {
  kind: 'salutation' | 'body' | 'sigLead' | 'sigName' | 'ps';
  text: string;
}

export const LetterScene: React.FC<LetterSceneProps> = ({ config, onNext }) => {
  const lines = useMemo<TypedLine[]>(() => {
    const items: TypedLine[] = [
      { kind: 'salutation', text: formatTemplate(config.letterSalutation, config) },
      ...config.letterParagraphs.map((p) => ({
        kind: 'body' as const,
        text: formatTemplate(p, config),
      })),
      { kind: 'sigLead', text: config.letterSignatureLead },
      { kind: 'sigName', text: config.senderName },
    ];
    if (config.letterPs.trim()) {
      items.push({ kind: 'ps', text: formatTemplate(config.letterPs, config) });
    }
    return items;
  }, [config]);

  const totalChars = useMemo(
    () => lines.reduce((sum, l) => sum + l.text.length, 0),
    [lines]
  );

  const [typedCount, setTypedCount] = useState(0);
  const done = typedCount >= totalChars;

  useEffect(() => {
    if (done) return;

    // Determine current character for slightly more natural punctuation pauses
    let acc = 0;
    let currentChar = '';
    for (const line of lines) {
      if (typedCount < acc + line.text.length) {
        currentChar = line.text[typedCount - acc] ?? '';
        break;
      }
      acc += line.text.length;
    }

    const baseDelay = config.typingSpeedMs;
    const delay =
      currentChar === '.' || currentChar === '!' || currentChar === '?'
        ? baseDelay * 7
        : currentChar === ',' || currentChar === '—'
        ? baseDelay * 3.8
        : typedCount === 0
        ? 380
        : baseDelay;

    const timer = window.setTimeout(() => {
      setTypedCount((c) => Math.min(totalChars, c + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedCount, done, lines, totalChars, config.typingSpeedMs]);

  // Slice text per line based on typedCount
  let remaining = typedCount;
  const renderedLines = lines.map((line, idx) => {
    const visibleLength = Math.max(0, Math.min(line.text.length, remaining));
    const text = line.text.slice(0, visibleLength);
    const isActiveLine =
      !done && remaining >= 0 && remaining <= line.text.length &&
      (idx === 0 || visibleLength > 0 || remaining === 0);
    remaining -= line.text.length;
    return { ...line, text, show: visibleLength > 0 || (idx === 0 && !done), isActiveLine };
  });

  // Track single cursor strictly on the current typing line
  const activeCursorIdx = renderedLines.findIndex((l) => l.isActiveLine);

  const Cursor = () => (
    <span
      aria-hidden="true"
      className="anim-cursor ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] rounded-full bg-[#ffd98e] shadow-[0_0_8px_#ffd98e]"
    />
  );

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-6 px-5 py-12">
      <div className="anim-rise text-center">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-amber-200/80">
          <Feather className="h-3.5 w-3.5 text-[#ffd98e]" />
          {config.letterEyebrow}
        </span>
      </div>

      {/* Auto-typing dark-sky glass note card */}
      <div className="glass-card thin-scroll w-full max-w-[520px] max-h-[64vh] overflow-y-auto rounded-[28px] px-7 py-7 text-left sm:px-9 sm:py-8">
        {renderedLines.map((line, idx) => {
          if (!line.show && done) return null;
          if (!line.show) return null;
          const showCursor = !done && idx === activeCursorIdx;

          if (line.kind === 'salutation') {
            return (
              <p
                key={idx}
                className="font-serif text-[28px] font-semibold italic leading-tight text-[#ffd98e] sm:text-[32px]"
              >
                {line.text}
                {showCursor && <Cursor />}
              </p>
            );
          }

          if (line.kind === 'body') {
            return (
              <p
                key={idx}
                className="mt-4 text-[14.8px] leading-[1.72] text-amber-50/90 sm:text-[15.5px]"
              >
                {line.text}
                {showCursor && <Cursor />}
              </p>
            );
          }

          if (line.kind === 'sigLead') {
            return (
              <p
                key={idx}
                className="mt-6 border-t border-amber-200/15 pt-4 text-[12.5px] tracking-wide text-amber-100/62"
              >
                {line.text}
                {showCursor && <Cursor />}
              </p>
            );
          }

          if (line.kind === 'sigName') {
            return (
              <p
                key={idx}
                className="font-serif text-[30px] font-semibold italic leading-tight text-[#ffe3a6]"
              >
                {line.text}
                {showCursor && <Cursor />}
              </p>
            );
          }

          return (
            <p key={idx} className="mt-2.5 text-[13px] italic text-rose-200/82">
              {line.text}
              {showCursor && <Cursor />}
            </p>
          );
        })}
      </div>

      {/* Subtle helper + Primary CTA */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {!done ? (
          <button
            type="button"
            onClick={() => setTypedCount(totalChars)}
            className="rounded-full border border-amber-200/25 bg-[#1d0f42]/70 px-4 py-2.5 text-[12.5px] font-medium text-amber-100/85 backdrop-blur-md transition hover:border-amber-200/50 hover:text-amber-100"
          >
            Show full note
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setTypedCount(0)}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/25 bg-[#1d0f42]/70 px-4 py-2.5 text-[12.5px] font-medium text-amber-100/85 backdrop-blur-md transition hover:border-amber-200/50 hover:text-amber-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay typing</span>
          </button>
        )}

        <PrimaryButton onClick={onNext}>{config.letterCta}</PrimaryButton>
      </div>
    </div>
  );
};
