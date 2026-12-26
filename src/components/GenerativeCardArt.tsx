import React, { useEffect, useRef } from 'react';

interface GenerativeCardArtProps {
  className?: string;
}

export function GenerativeCardArt({ className = '' }: GenerativeCardArtProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;

      // Gallery obsidian gradient ground
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#060A17');
      bg.addColorStop(0.6, '#141117');
      bg.addColorStop(1, '#0C2166');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const px = pointerRef.current.x * w;
      const py = pointerRef.current.y * h;
      const pullStrength = pointerRef.current.active ? 26 : 12;

      const lines = 11;
      for (let i = 0; i < lines; i++) {
        const progress = i / (lines - 1);
        const baseY = h * (0.16 + progress * 0.68);
        ctx.beginPath();

        for (let x = 0; x <= w; x += 6) {
          const dx = x - px;
          const dy = baseY - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.exp(-(dist * dist) / (Math.max(w, 240) * 140));
          const wave =
            Math.sin(x * 0.018 + time * 1.15 + i * 0.52) * 14 +
            Math.cos(x * 0.009 - time * 0.7 + i * 0.35) * 9;
          const y = baseY + wave + Math.sin(time * 2 + i) * influence * pullStrength * (dy >= 0 ? 1 : -1);

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const isHighlight = i === 5 || i === 6;
        ctx.strokeStyle = isHighlight
          ? 'rgba(59, 130, 246, 0.9)'
          : `rgba(244, 244, 245, ${0.14 + progress * 0.24})`;
        ctx.lineWidth = isHighlight ? 2 : 1;
        ctx.stroke();
      }

      // Soft warm accent node tracking pointer gently
      const orbX = w * 0.5 + (px - w * 0.5) * 0.28;
      const orbY = h * 0.5 + (py - h * 0.5) * 0.28;
      const radial = ctx.createRadialGradient(orbX, orbY, 2, orbX, orbY, Math.min(w, h) * 0.45);
      radial.addColorStop(0, 'rgba(59, 130, 246, 0.26)');
      radial.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, w, h);

      if (!prefersReduced) {
        time += 0.016;
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
    };
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    };
  };

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#060A17] ${className}`}>
      <canvas
        ref={canvasRef}
        onPointerMove={handleMove}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
        className="w-full h-full block"
        aria-label="Interactive harmonic wave artwork"
      />
    </div>
  );
}
