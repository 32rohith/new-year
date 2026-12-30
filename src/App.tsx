import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CelestialCanvas, CelestialCanvasHandle, SkyIntensity } from './components/CelestialCanvas';
import { FinaleScene } from './components/scenes/FinaleScene';
import { HeroScene } from './components/scenes/HeroScene';
import { LanternRevealScene } from './components/scenes/LanternRevealScene';
import { LetterScene } from './components/scenes/LetterScene';
import { ManifestLanternsScene } from './components/scenes/ManifestLanternsScene';
import { ToastScene } from './components/scenes/ToastScene';
import { WishesRocketsScene } from './components/scenes/WishesRocketsScene';
import { CONFIG } from './config';
import { soundEngine } from './lib/sound';

const PAGES = [
  'hero',
  'lantern',
  'letter',
  'wishes',
  'toast',
  'manifest',
  'finale',
] as const;

type PageId = (typeof PAGES)[number];

const SKY_BY_PAGE: Record<PageId, SkyIntensity> = {
  hero: 'calm',
  lantern: 'lantern',
  letter: 'calm',
  wishes: 'wishes',
  toast: 'toast',
  manifest: 'lantern',
  finale: 'finale',
};

export function App() {
  const [pageIndex, setPageIndex] = useState(0);
  const [visitKey, setVisitKey] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [flashKey, setFlashKey] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const canvasRef = useRef<CelestialCanvasHandle | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const transitioningRef = useRef(false);

  const currentPage: PageId = PAGES[pageIndex];

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2200);
  }, []);

  // Every page transition bursts fireworks across the sky!
  const transitionToPage = useCallback(
    (nextIndex: number) => {
      if (transitioningRef.current) return;
      const clamped = Math.max(0, Math.min(PAGES.length - 1, nextIndex));
      transitioningRef.current = true;
      setTransitioning(true);
      setFlashKey((k) => k + 1);

      canvasRef.current?.triggerTransitionBurst();
      soundEngine.playFireworkPop(1.0);
      soundEngine.playChime(0.95 + clamped * 0.03);

      window.setTimeout(() => {
        setPageIndex(clamped);
        setVisitKey((k) => k + 1);
        setTransitioning(false);
        transitioningRef.current = false;
      }, 360);
    },
    []
  );

  const goNext = useCallback(() => {
    if (pageIndex < PAGES.length - 1) {
      transitionToPage(pageIndex + 1);
    }
  }, [pageIndex, transitionToPage]);

  const goBack = useCallback(() => {
    if (pageIndex > 0) {
      transitionToPage(pageIndex - 1);
    }
  }, [pageIndex, transitionToPage]);

  const handleToggleSound = useCallback(() => {
    const next = soundEngine.toggle();
    setSoundOn(next);
    showToast(next ? 'Sound chimes enabled ♪' : 'Sound muted');
  }, [showToast]);

  useEffect(() => {
    document.title = `Happy New Year ${CONFIG.targetYear}, ${CONFIG.recipientName} ✨`;
  }, []);

  // Scene callbacks
  const handleLanternLiftOff = useCallback(() => {
    soundEngine.playLanternBloom();
  }, []);

  const handleWishBurstAt = useCallback((xRatio: number, yRatio: number, color: string) => {
    canvasRef.current?.burstAt(xRatio, yRatio, color, 1.2);
  }, []);

  const handleToastClink = useCallback(() => {
    soundEngine.playGlassClink();
    canvasRef.current?.launchVolley(3);
  }, []);

  const handleFinaleVolley = useCallback(() => {
    canvasRef.current?.launchVolley(4);
  }, []);

  const handleCanvasBurst = useCallback((intensity: number) => {
    soundEngine.playFireworkPop(intensity);
  }, []);

  const renderedPage = useMemo(() => {
    switch (currentPage) {
      case 'hero':
        return <HeroScene config={CONFIG} onNext={goNext} />;
      case 'lantern':
        return (
          <LanternRevealScene
            config={CONFIG}
            onLanternLiftOff={handleLanternLiftOff}
            onAscendComplete={goNext}
          />
        );
      case 'letter':
        return <LetterScene config={CONFIG} onNext={goNext} />;
      case 'wishes':
        return (
          <WishesRocketsScene
            config={CONFIG}
            onBurstAt={handleWishBurstAt}
            onNext={goNext}
          />
        );
      case 'toast':
        return <ToastScene config={CONFIG} onClink={handleToastClink} onNext={goNext} />;
      case 'manifest':
        return <ManifestLanternsScene config={CONFIG} onNext={goNext} />;
      case 'finale':
        return (
          <FinaleScene
            config={CONFIG}
            onReplay={() => transitionToPage(0)}
            onLaunchFinaleVolley={handleFinaleVolley}
          />
        );
    }
  }, [
    currentPage,
    goNext,
    handleLanternLiftOff,
    handleWishBurstAt,
    handleToastClink,
    handleFinaleVolley,
    transitionToPage,
  ]);

  return (
    <div
      onPointerDown={() => soundEngine.unlock()}
      className="relative h-[100dvh] w-full overflow-hidden bg-[#12092b]"
    >
      {/* Persistent full-screen celestial night sky canvas */}
      <CelestialCanvas
        ref={canvasRef}
        intensity={SKY_BY_PAGE[currentPage]}
        onFireworkBurst={handleCanvasBurst}
      />

      {/* Soft cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(10,4,28,0.48)_100%)]"
      />

      {/* Warm golden flash overlay during firework page transitions */}
      {flashKey > 0 && (
        <div
          key={flashKey}
          aria-hidden="true"
          className="anim-flash pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              'radial-gradient(circle at 50% 34%, rgba(255,226,158,0.5) 0%, rgba(246,169,107,0.16) 42%, transparent 72%)',
          }}
        />
      )}

      {/* Minimal floating website controls */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5">
        <div>
          {pageIndex > 0 && (
            <button
              type="button"
              onClick={goBack}
              aria-label="Go back"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1a0d3b]/55 px-3.5 py-2 text-[12px] font-medium text-amber-100/85 backdrop-blur-md transition hover:border-amber-200/45 hover:bg-[#2a175a]/75"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
          className={`pointer-events-auto flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-medium backdrop-blur-md transition ${
            soundOn
              ? 'border-amber-200/50 bg-amber-300/20 text-amber-100'
              : 'border-white/15 bg-[#1a0d3b]/55 text-amber-100/75 hover:border-amber-200/45 hover:text-amber-100'
          }`}
        >
          {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </header>

      {/* Toast message */}
      <div
        className={`pointer-events-none fixed left-1/2 top-16 z-50 -translate-x-1/2 transition-all duration-300 ${
          toastMessage ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="rounded-full border border-amber-200/35 bg-[#1d0f42]/92 px-4 py-1.5 text-xs font-medium text-amber-100 shadow-lg backdrop-blur-md">
          {toastMessage}
        </div>
      </div>

      {/* Active Page */}
      <main
        key={`${currentPage}-${visitKey}`}
        className={`relative z-10 h-full w-full overflow-y-auto overflow-x-hidden transition-all duration-300 ${
          transitioning ? 'scale-[0.98] opacity-0' : 'anim-page opacity-100'
        }`}
      >
        {renderedPage}
      </main>
    </div>
  );
}

export default App;
