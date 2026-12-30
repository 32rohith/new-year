import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export type SkyIntensity = 'calm' | 'lantern' | 'wishes' | 'toast' | 'finale';

export interface CelestialCanvasHandle {
  launchFirework: (targetXRatio?: number, targetYRatio?: number, color?: string) => void;
  burstAt: (xRatio: number, yRatio: number, color?: string, sizeScale?: number) => void;
  triggerTransitionBurst: () => void;
  launchVolley: (count?: number) => void;
  burstConfetti: (originXRatio?: number, originYRatio?: number) => void;
}

interface CelestialCanvasProps {
  intensity: SkyIntensity;
  paused?: boolean;
  onFireworkBurst?: (intensity: number) => void;
}

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  fourPoint: boolean;
  tint: string;
}

interface Bokeh {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  vx: number;
  vy: number;
  color: string;
}

interface Lantern {
  x: number;
  y: number;
  scale: number;
  depth: number; // 0 = far, 1 = mid, 2 = near
  speed: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  hueShift: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
  size: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  drag: number;
  gravity: number;
  trail: Array<{ x: number; y: number }>;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vRot: number;
  life: number;
  maxLife: number;
  color: string;
  width: number;
  height: number;
  shape: 'rect' | 'ribbon' | 'heart' | 'envelope';
  wobblePhase: number;
}

const FIREWORK_PALETTES = [
  '#ffd98e',
  '#ffb27c',
  '#ff8fb8',
  '#c8b3ff',
  '#ffeec2',
  '#9ee4ff',
  '#ffcf70',
];

const CONFETTI_COLORS = [
  '#f5c96b', // metallic gold
  '#ffeec2', // warm cream
  '#9c68d8', // royal violet
  '#6c399e', // deep purple
  '#d95b96', // berry magenta
  '#f5b3d0', // soft blush
  '#b882e8', // lavender
];

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  const inner = r * 0.24;
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : inner;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawMiniHeart(ctx: CanvasRenderingContext2D, size: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.5, -s * 1.1, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.5, -s * 1.1, s, -s * 0.35, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
}

function drawMiniEnvelope(ctx: CanvasRenderingContext2D, w: number, h: number, color: string) {
  ctx.fillStyle = '#fff3e2';
  ctx.strokeStyle = 'rgba(246, 169, 107, 0.75)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-w / 2, -h / 2);
  ctx.lineTo(0, h * 0.08);
  ctx.lineTo(w / 2, -h / 2);
  ctx.stroke();

  ctx.save();
  ctx.translate(0, h * 0.06);
  drawMiniHeart(ctx, w * 0.2, color);
  ctx.restore();
}

export const CelestialCanvas = forwardRef<CelestialCanvasHandle, CelestialCanvasProps>(
  ({ intensity, paused = false, onFireworkBurst }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const intensityRef = useRef<SkyIntensity>(intensity);
    const pausedRef = useRef<boolean>(paused);
    const onBurstRef = useRef(onFireworkBurst);

    const rocketsRef = useRef<Rocket[]>([]);
    const sparksRef = useRef<Spark[]>([]);
    const confettiRef = useRef<ConfettiPiece[]>([]);
    const sizeRef = useRef({ w: 390, h: 844 });

    useEffect(() => {
      intensityRef.current = intensity;
    }, [intensity]);

    useEffect(() => {
      pausedRef.current = paused;
    }, [paused]);

    useEffect(() => {
      onBurstRef.current = onFireworkBurst;
    }, [onFireworkBurst]);

    const spawnRocket = (targetXRatio?: number, targetYRatio?: number, forcedColor?: string) => {
      const { w, h } = sizeRef.current;
      const startX = w * (targetXRatio !== undefined ? targetXRatio + (Math.random() - 0.5) * 0.08 : 0.14 + Math.random() * 0.72);
      const targetX = w * (targetXRatio ?? 0.16 + Math.random() * 0.68);
      const targetY = h * (targetYRatio ?? 0.13 + Math.random() * 0.34);
      const color = forcedColor ?? FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const dx = targetX - startX;
      const dy = targetY - (h + 10);
      const flightFrames = 42 + Math.random() * 14;

      rocketsRef.current.push({
        x: startX,
        y: h + 10,
        vx: dx / flightFrames,
        vy: dy / flightFrames,
        targetY,
        color,
        trail: [],
        size: 2.3 + Math.random() * 1.1,
      });
    };

    const explodeAt = (x: number, y: number, color: string, sizeScale = 1) => {
      const isRing = Math.random() < 0.28;
      const count = Math.round((isRing ? 36 : 48 + Math.floor(Math.random() * 22)) * Math.min(1.3, sizeScale));
      const secondary =
        FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (isRing ? 0 : (Math.random() - 0.5) * 0.18);
        const speed =
          (isRing ? 2.7 + Math.random() * 0.5 : 1.1 + Math.pow(Math.random(), 0.7) * 3.8) *
          sizeScale;

        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 56 + Math.random() * 36,
          color: i % 4 === 0 ? '#fff6e0' : i % 3 === 0 ? secondary : color,
          size: (1.5 + Math.random() * 1.8) * Math.min(1.25, sizeScale),
          drag: 0.962 + Math.random() * 0.012,
          gravity: 0.042 + Math.random() * 0.018,
          trail: [],
        });
      }

      // Soft inner core bloom sparks
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = Math.random() * 1.4 * sizeScale;
        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 0,
          maxLife: 34 + Math.random() * 18,
          color: '#fff9ec',
          size: 2.3,
          drag: 0.94,
          gravity: 0.015,
          trail: [],
        });
      }

      onBurstRef.current?.(intensityRef.current === 'finale' ? 1.15 : 0.9);
    };

    const spawnConfettiBurst = (originXRatio = 0.5, originYRatio = 0.86) => {
      const { w, h } = sizeRef.current;
      const ox = w * originXRatio;
      const oy = h * originYRatio;

      for (let i = 0; i < 72; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.25;
        const speed = 5.5 + Math.random() * 8.2;
        const roll = Math.random();
        const shape: ConfettiPiece['shape'] =
          roll < 0.14 ? 'envelope' : roll < 0.34 ? 'heart' : roll < 0.62 ? 'ribbon' : 'rect';

        confettiRef.current.push({
          x: ox + (Math.random() - 0.5) * 24,
          y: oy + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22,
          life: 0,
          maxLife: 110 + Math.random() * 75,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          width: shape === 'envelope' ? 14 : shape === 'heart' ? 7 : 5 + Math.random() * 4,
          height: shape === 'envelope' ? 10 : shape === 'ribbon' ? 11 : 4 + Math.random() * 3,
          shape,
          wobblePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    useImperativeHandle(ref, () => ({
      launchFirework: (tx, ty, color) => spawnRocket(tx, ty, color),
      burstAt: (xRatio, yRatio, color = '#ffd98e', sizeScale = 1.15) => {
        const { w, h } = sizeRef.current;
        explodeAt(w * xRatio, h * yRatio, color, sizeScale);
      },
      triggerTransitionBurst: () => {
        const { w, h } = sizeRef.current;
        explodeAt(w * 0.5, h * 0.34, '#ffd98e', 1.25);
        window.setTimeout(() => explodeAt(w * 0.25, h * 0.26, '#ff9ec7', 0.95), 110);
        window.setTimeout(() => explodeAt(w * 0.76, h * 0.28, '#c2b0ff', 0.95), 180);
      },
      launchVolley: (count = 3) => {
        for (let i = 0; i < count; i++) {
          window.setTimeout(() => {
            spawnRocket(0.18 + (i / Math.max(1, count - 1)) * 0.64, 0.16 + Math.random() * 0.22);
          }, i * 240);
        }
      },
      burstConfetti: (ox, oy) => spawnConfettiBurst(ox, oy),
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let stars: Star[] = [];
      let bokeh: Bokeh[] = [];
      let lanterns: Lantern[] = [];

      const initWorld = (w: number, h: number) => {
        stars = Array.from({ length: 72 }, (_, idx) => {
          const fourPoint = idx % 5 === 0;
          return {
            x: Math.random() * w,
            y: Math.random() * h * 0.88,
            size: fourPoint ? 3.5 + Math.random() * 4.8 : 0.7 + Math.random() * 1.5,
            baseAlpha: fourPoint ? 0.45 + Math.random() * 0.45 : 0.25 + Math.random() * 0.6,
            twinkleSpeed: 0.012 + Math.random() * 0.025,
            phase: Math.random() * Math.PI * 2,
            fourPoint,
            tint: idx % 3 === 0 ? '#ffe9be' : idx % 3 === 1 ? '#ffffff' : '#dfd4ff',
          };
        });

        bokeh = Array.from({ length: 18 }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: 10 + Math.random() * 26,
          alpha: 0.028 + Math.random() * 0.045,
          vx: (Math.random() - 0.5) * 0.12,
          vy: -0.08 - Math.random() * 0.18,
          color: Math.random() > 0.35 ? '#ffca85' : '#b28cff',
        }));

        lanterns = Array.from({ length: 11 }, (_, idx) => {
          const depth = idx < 4 ? 0 : idx < 8 ? 1 : 2;
          const scale = depth === 0 ? 0.52 + Math.random() * 0.16 : depth === 1 ? 0.78 + Math.random() * 0.18 : 1.05 + Math.random() * 0.22;
          return {
            x: Math.random() * w,
            y: Math.random() * h,
            scale,
            depth,
            speed: depth === 0 ? 0.18 + Math.random() * 0.12 : depth === 1 ? 0.3 + Math.random() * 0.18 : 0.45 + Math.random() * 0.22,
            swayAmp: 8 + depth * 6 + Math.random() * 8,
            swayFreq: 0.008 + Math.random() * 0.006,
            phase: Math.random() * Math.PI * 2,
            hueShift: (Math.random() - 0.5) * 14,
          };
        });
      };

      const resize = () => {
        const parent = canvas.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        const w = Math.max(200, Math.round(rect.width));
        const h = Math.max(300, Math.round(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        sizeRef.current = { w, h };

        if (stars.length === 0) {
          initWorld(w, h);
        }
      };

      resize();
      const ro = new ResizeObserver(resize);
      if (canvas.parentElement) ro.observe(canvas.parentElement);

      let frame = 0;
      let nextFireworkFrame = 95;
      let rafId = 0;

      const drawLantern = (l: Lantern, t: number) => {
        const swayX = Math.sin(t * l.swayFreq + l.phase) * l.swayAmp;
        const px = l.x + swayX;
        const py = l.y;
        const bodyW = 20 * l.scale;
        const bodyH = 26 * l.scale;
        const alpha = l.depth === 0 ? 0.46 : l.depth === 1 ? 0.7 : 0.88;
        const flicker = 0.92 + Math.sin(t * 0.14 + l.phase * 3) * 0.08;

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(Math.sin(t * l.swayFreq * 0.8 + l.phase) * 0.06);
        ctx.globalAlpha = alpha;

        // Warm outer halo
        const halo = ctx.createRadialGradient(0, bodyH * 0.12, 2, 0, bodyH * 0.12, bodyH * 1.9);
        halo.addColorStop(0, `rgba(255, 200, 118, ${0.42 * flicker})`);
        halo.addColorStop(0.45, `rgba(246, 146, 86, ${0.14 * flicker})`);
        halo.addColorStop(1, 'rgba(246, 146, 86, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, bodyH * 0.12, bodyH * 1.9, 0, Math.PI * 2);
        ctx.fill();

        // Lantern paper body
        const grad = ctx.createLinearGradient(0, -bodyH / 2, 0, bodyH / 2);
        grad.addColorStop(0, '#ffd485');
        grad.addColorStop(0.55, '#f6a259');
        grad.addColorStop(1, '#c96238');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-bodyW * 0.38, -bodyH * 0.5);
        ctx.quadraticCurveTo(0, -bodyH * 0.58, bodyW * 0.38, -bodyH * 0.5);
        ctx.quadraticCurveTo(bodyW * 0.58, -bodyH * 0.1, bodyW * 0.34, bodyH * 0.48);
        ctx.lineTo(-bodyW * 0.34, bodyH * 0.48);
        ctx.quadraticCurveTo(-bodyW * 0.58, -bodyH * 0.1, -bodyW * 0.38, -bodyH * 0.5);
        ctx.closePath();
        ctx.fill();

        // Inner candle glow
        const core = ctx.createRadialGradient(0, bodyH * 0.25, 1, 0, bodyH * 0.1, bodyW * 0.55);
        core.addColorStop(0, `rgba(255, 251, 224, ${0.95 * flicker})`);
        core.addColorStop(0.55, `rgba(255, 210, 120, ${0.6 * flicker})`);
        core.addColorStop(1, 'rgba(255, 165, 80, 0)');
        ctx.fillStyle = core;
        ctx.fill();

        // Subtle rim base
        ctx.fillStyle = 'rgba(110, 46, 28, 0.65)';
        ctx.fillRect(-bodyW * 0.24, bodyH * 0.44, bodyW * 0.48, 2.2 * l.scale);

        ctx.restore();
      };

      const render = () => {
        const { w, h } = sizeRef.current;
        const motionActive = !pausedRef.current && !prefersReduced;
        if (motionActive) frame++;

        // 1. Deep indigo-to-violet night sky gradient
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#12092b');
        sky.addColorStop(0.52, '#24124d');
        sky.addColorStop(1, '#160a33');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Soft warm horizon glow
        const horizon = ctx.createRadialGradient(w * 0.5, h * 0.96, 20, w * 0.5, h * 0.96, h * 0.62);
        const mode = intensityRef.current;
        const glowBoost = mode === 'toast' || mode === 'finale' ? 0.24 : mode === 'lantern' ? 0.22 : 0.15;
        horizon.addColorStop(0, `rgba(246, 152, 92, ${glowBoost})`);
        horizon.addColorStop(0.42, 'rgba(128, 62, 168, 0.12)');
        horizon.addColorStop(1, 'rgba(22, 10, 51, 0)');
        ctx.fillStyle = horizon;
        ctx.fillRect(0, 0, w, h);

        // Subtle upper violet nebula
        const nebula = ctx.createRadialGradient(w * 0.2, h * 0.18, 10, w * 0.2, h * 0.18, w * 0.72);
        nebula.addColorStop(0, 'rgba(132, 84, 214, 0.14)');
        nebula.addColorStop(1, 'rgba(18, 9, 43, 0)');
        ctx.fillStyle = nebula;
        ctx.fillRect(0, 0, w, h);

        // 2. Twinkling stars & 4-point sparkles
        for (const s of stars) {
          const twinkle = prefersReduced
            ? 1
            : 0.58 + 0.42 * Math.sin(frame * s.twinkleSpeed + s.phase);
          const alpha = s.baseAlpha * twinkle;
          if (s.fourPoint) {
            drawFourPointStar(ctx, s.x, s.y, s.size * (0.85 + 0.2 * twinkle), s.tint, alpha);
          } else {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = s.tint;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        // 3. Soft drifting bokeh dust
        for (const b of bokeh) {
          if (motionActive) {
            b.x += b.vx;
            b.y += b.vy;
            if (b.y < -b.radius * 2) {
              b.y = h + b.radius * 2;
              b.x = Math.random() * w;
            }
            if (b.x < -b.radius * 2) b.x = w + b.radius * 2;
            if (b.x > w + b.radius * 2) b.x = -b.radius * 2;
          }
          const bg = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
          bg.addColorStop(0, b.color);
          bg.addColorStop(1, 'rgba(255, 200, 130, 0)');
          ctx.save();
          ctx.globalAlpha = b.alpha;
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 4. Parallax rising sky lanterns (sorted far -> near)
        for (const l of lanterns) {
          if (motionActive) {
            l.y -= l.speed * (mode === 'lantern' ? 1.25 : 1);
            if (l.y < -55 * l.scale) {
              l.y = h + 45 * l.scale + Math.random() * 40;
              l.x = 22 + Math.random() * (w - 44);
            }
          }
          drawLantern(l, frame);
        }

        // 5. Periodic ambient fireworks based on scene intensity
        if (motionActive && frame >= nextFireworkFrame) {
          spawnRocket();
          if (mode === 'finale') {
            nextFireworkFrame = frame + 42 + Math.floor(Math.random() * 40);
          } else if (mode === 'toast') {
            nextFireworkFrame = frame + 52 + Math.floor(Math.random() * 48);
          } else if (mode === 'wishes') {
            nextFireworkFrame = frame + 68 + Math.floor(Math.random() * 52);
          } else if (mode === 'calm') {
            nextFireworkFrame = frame + 150 + Math.floor(Math.random() * 110);
          } else {
            nextFireworkFrame = frame + 190 + Math.floor(Math.random() * 120);
          }
        }

        // 6. Update & draw rockets
        if (motionActive) {
          for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
            const r = rocketsRef.current[i];
            r.trail.push({ x: r.x, y: r.y });
            if (r.trail.length > 14) r.trail.shift();
            r.x += r.vx;
            r.y += r.vy;
            r.vy += 0.015;

            if (r.y <= r.targetY || r.vy >= -0.3) {
              explodeAt(r.x, r.y, r.color);
              rocketsRef.current.splice(i, 1);
            }
          }
        }

        for (const r of rocketsRef.current) {
          for (let i = 0; i < r.trail.length; i++) {
            const pt = r.trail[i];
            const ratio = i / r.trail.length;
            ctx.save();
            ctx.globalAlpha = ratio * 0.72;
            ctx.fillStyle = r.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, r.size * ratio * 0.9, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.save();
          ctx.fillStyle = '#fff9ec';
          ctx.shadowColor = r.color;
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 7. Update & draw firework sparks
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = sparksRef.current.length - 1; i >= 0; i--) {
          const sp = sparksRef.current[i];
          if (motionActive) {
            sp.trail.push({ x: sp.x, y: sp.y });
            if (sp.trail.length > 6) sp.trail.shift();
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vx *= sp.drag;
            sp.vy = sp.vy * sp.drag + sp.gravity;
            sp.life++;
          }
          const progress = sp.life / sp.maxLife;
          if (progress >= 1) {
            sparksRef.current.splice(i, 1);
            continue;
          }

          const alpha = Math.pow(1 - progress, 1.4);
          if (sp.trail.length > 1) {
            ctx.strokeStyle = sp.color;
            ctx.globalAlpha = alpha * 0.55;
            ctx.lineWidth = Math.max(0.6, sp.size * 0.75 * (1 - progress * 0.5));
            ctx.beginPath();
            ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
            for (let t = 1; t < sp.trail.length; t++) {
              ctx.lineTo(sp.trail[t].x, sp.trail[t].y);
            }
            ctx.stroke();
          }
          ctx.globalAlpha = alpha;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, Math.max(0.5, sp.size * (1 - progress * 0.4)), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // 8. Update & draw confetti + mini heart envelopes
        for (let i = confettiRef.current.length - 1; i >= 0; i--) {
          const c = confettiRef.current[i];
          if (motionActive) {
            c.x += c.vx + Math.sin(frame * 0.08 + c.wobblePhase) * 0.65;
            c.y += c.vy;
            c.vx *= 0.985;
            c.vy += 0.14;
            c.rotation += c.vRot;
            c.life++;
          }
          const p = c.life / c.maxLife;
          if (p >= 1 || c.y > h + 40) {
            confettiRef.current.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p > 0.72 ? (1 - p) / 0.28 : 1;
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rotation);

          if (c.shape === 'heart') {
            drawMiniHeart(ctx, c.width, c.color);
          } else if (c.shape === 'envelope') {
            drawMiniEnvelope(ctx, c.width, c.height, '#e5b353');
          } else {
            ctx.fillStyle = c.color;
            ctx.scale(Math.cos(frame * 0.1 + c.wobblePhase), 1);
            ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height);
          }
          ctx.restore();
        }

        rafId = window.requestAnimationFrame(render);
      };

      rafId = window.requestAnimationFrame(render);

      return () => {
        window.cancelAnimationFrame(rafId);
        ro.disconnect();
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    );
  }
);

CelestialCanvas.displayName = 'CelestialCanvas';
