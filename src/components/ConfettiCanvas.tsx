import { useEffect, useRef } from 'react';

interface FallingPiece {
  x: number;
  y: number;
  width: number;
  height: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  color: string;
  opacity: number;
  shape: 'rect' | 'circle' | 'heart';
}

interface BurstPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  color: string;
  life: number;
  decay: number;
  shape: 'rect' | 'circle' | 'heart';
}

export interface ConfettiBurstEvent {
  id: number;
  originX?: number; // 0..1 ratio of viewport width
  originY?: number; // 0..1 ratio of viewport height
  count?: number;
}

const PALETTE = ['#E8DCFF', '#C9A8FA', '#A672F2', '#7E43DB', '#F3D081', '#D9B8FF', '#FFFFFF'];

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const s = size * 0.6;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.1, s * 0.7, 0, s * 1.45);
  ctx.bezierCurveTo(s * 1.1, s * 0.7, s, -s * 0.4, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
}

export function ConfettiCanvas({ burstEvent }: { burstEvent: ConfettiBurstEvent | null }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstsRef = useRef<BurstPiece[]>([]);
  const sizeRef = useRef({ width: 1200, height: 800 });

  // Trigger celebratory bursts when burstEvent changes
  useEffect(() => {
    if (!burstEvent) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const { width, height } = sizeRef.current;
    const ox = (burstEvent.originX ?? 0.5) * width;
    const oy = (burstEvent.originY ?? 0.38) * height;
    const count = burstEvent.count ?? 75;

    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 8.5;
      burstsRef.current.push({
        x: ox,
        y: oy,
        vx: Math.cos(theta) * speed,
        vy: Math.sin(theta) * speed - 3.6,
        size: 4 + Math.random() * 5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.24,
        color: PALETTE[i % PALETTE.length],
        life: 1,
        decay: 0.0085 + Math.random() * 0.007,
        shape: i % 5 === 0 ? 'heart' : i % 3 === 0 ? 'circle' : 'rect',
      });
    }
  }, [burstEvent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      sizeRef.current = { width, height };
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const createPiece = (randomY: boolean): FallingPiece => {
      const { width, height } = sizeRef.current;
      const r = Math.random();
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        width: 5 + Math.random() * 6,
        height: 3 + Math.random() * 5,
        speedY: 0.55 + Math.random() * 1.15,
        speedX: (Math.random() - 0.5) * 0.55,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.045,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        opacity: 0.42 + Math.random() * 0.45,
        shape: r > 0.82 ? 'heart' : r > 0.52 ? 'circle' : 'rect',
      };
    };

    const count = prefersReduced ? 18 : 48;
    const falling: FallingPiece[] = Array.from({ length: count }, () => createPiece(true));

    const draw = () => {
      const { width, height } = sizeRef.current;
      ctx.clearRect(0, 0, width, height);

      for (const p of falling) {
        if (!prefersReduced) {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.angle * 0.7) * 0.35;
          p.angle += p.spin;
          if (p.y > height + 24) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 24) p.x = -20;
          if (p.x < -24) p.x = width + 20;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.height * 0.65, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawHeart(ctx, p.width * 0.85);
        }
        ctx.restore();
      }

      const bursts = burstsRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.vy += 0.16;
        b.vx *= 0.99;
        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.spin;
        b.life -= b.decay;

        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.fillStyle = b.color;

        if (b.shape === 'rect') {
          ctx.fillRect(-b.size, -b.size * 0.5, b.size * 2, b.size);
        } else if (b.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, b.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawHeart(ctx, b.size * 1.15);
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
