import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rot: number;
  vRot: number;
  shape: 'square' | 'triangle' | 'circle';
  life: number;
  maxLife: number;
}

const BURST_COLORS = ['#FF4F17', '#C6FF2E', '#1F51FF', '#FF2E7E', '#00C896', '#FFD60A'];

export function ClickBurstLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawn = (x: number, y: number) => {
      const count = 12;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 2.4 + Math.random() * 4.4;
        const shapes: Particle['shape'][] = ['square', 'triangle', 'circle'];
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.6,
          size: 4 + Math.random() * 5,
          color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.28,
          shape: shapes[i % shapes.length],
          life: 0,
          maxLife: 28 + Math.random() * 14,
        });
      }
    };

    const onClick = (e: MouseEvent) => {
      spawn(e.clientX, e.clientY);
    };

    window.addEventListener('click', onClick);

    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particles = particles.filter((p) => p.life < p.maxLife);
      for (const p of particles) {
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.19; // gentle playful gravity
        p.vx *= 0.96;
        p.rot += p.vRot;

        const alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.shape === 'square') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size / 1.6);
          ctx.lineTo(p.size / 1.6, p.size / 1.6);
          ctx.lineTo(-p.size / 1.6, p.size / 1.6);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[60]"
    />
  );
}
