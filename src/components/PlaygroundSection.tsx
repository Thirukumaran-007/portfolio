import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { RevealBlock } from './MotionPrimitives';

type PlaygroundMode = 'Kinetic Wave' | 'Magnetic Field' | 'Prism Ribbon';
const MODES: PlaygroundMode[] = ['Kinetic Wave', 'Magnetic Field', 'Prism Ribbon'];

interface Ripple {
  x: number;
  y: number;
  age: number;
}

export function PlaygroundSection() {
  const [mode, setMode] = useState<PlaygroundMode>('Kinetic Wave');
  const [intensity, setIntensity] = useState(65);
  const [paused, setPaused] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, inside: false });
  const ripplesRef = useRef<Ripple[]>([]);
  const modeRef = useRef<PlaygroundMode>(mode);
  const intensityRef = useRef(intensity);
  const pausedRef = useRef(paused);

  modeRef.current = mode;
  intensityRef.current = intensity;
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let t = 0;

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

      const factor = intensityRef.current / 65;
      const currentMode = modeRef.current;

      // Clean dark gallery canvas so motion lines pop sharply
      ctx.fillStyle = '#060A17';
      ctx.fillRect(0, 0, w, h);

      const px = pointerRef.current.x * w;
      const py = pointerRef.current.y * h;

      // Update ripples
      ripplesRef.current = ripplesRef.current
        .map((r) => ({ ...r, age: r.age + (pausedRef.current ? 0 : 0.025) }))
        .filter((r) => r.age < 1.2);

      if (currentMode === 'Kinetic Wave') {
        const lineCount = 16;
        for (let i = 0; i < lineCount; i++) {
          const norm = i / (lineCount - 1);
          const baseY = h * (0.14 + norm * 0.72);
          ctx.beginPath();
          for (let x = 0; x <= w; x += 8) {
            const dx = x - px;
            const dy = baseY - py;
            const dist = Math.hypot(dx, dy);
            const pull = Math.exp(-(dist * dist) / (w * 90)) * (pointerRef.current.inside ? 46 : 16) * factor;

            let rippleOffset = 0;
            for (const r of ripplesRef.current) {
              const rd = Math.hypot(x - r.x, baseY - r.y);
              const waveFront = r.age * Math.max(w, h) * 0.7;
              rippleOffset +=
                Math.sin((rd - waveFront) * 0.05) *
                Math.exp(-Math.abs(rd - waveFront) * 0.015) *
                (1 - r.age / 1.2) *
                42;
            }

            const y =
              baseY +
              Math.sin(x * 0.011 + t * 1.4 + i * 0.36) * 20 * factor +
              Math.cos(x * 0.005 - t * 0.8 + i * 0.25) * 12 * factor +
              (dy >= 0 ? 1 : -1) * pull * Math.sin(t * 1.6 + norm * 3) +
              rippleOffset;

            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          const accent = i === 7 || i === 8;
          ctx.strokeStyle = accent
            ? 'rgba(59, 130, 246, 0.95)'
            : `rgba(244, 244, 245, ${0.12 + norm * 0.24})`;
          ctx.lineWidth = accent ? 2.2 : 1;
          ctx.stroke();
        }
      } else if (currentMode === 'Magnetic Field') {
        const cols = Math.max(12, Math.floor(w / 44));
        const rows = Math.max(6, Math.floor(h / 44));
        const gapX = w / (cols + 1);
        const gapY = h / (rows + 1);

        for (let r = 1; r <= rows; r++) {
          for (let c = 1; c <= cols; c++) {
            const x = c * gapX;
            const y = r * gapY;
            const dx = px - x;
            const dy = py - y;
            const dist = Math.hypot(dx, dy);
            const angle = Math.atan2(dy, dx) + Math.sin(t * 0.8 + c * 0.2 + r * 0.18) * 0.45;
            const influence = Math.min(1, 160 / (dist + 60));

            let rippleScale = 0;
            for (const rp of ripplesRef.current) {
              const rd = Math.hypot(x - rp.x, y - rp.y);
              const waveFront = rp.age * Math.max(w, h) * 0.7;
              rippleScale += Math.exp(-Math.abs(rd - waveFront) * 0.025) * (1 - rp.age / 1.2);
            }

            const len = (8 + influence * 14 + rippleScale * 14) * factor;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle);
            ctx.beginPath();
            ctx.moveTo(-len * 0.5, 0);
            ctx.lineTo(len * 0.5, 0);
            const isNear = influence > 0.52 || rippleScale > 0.35;
            ctx.strokeStyle = isNear
              ? `rgba(59, 130, 246, ${0.45 + influence * 0.55})`
              : 'rgba(244, 244, 245, 0.26)';
            ctx.lineWidth = isNear ? 2 : 1.2;
            ctx.lineCap = 'round';
            ctx.stroke();
            ctx.restore();
          }
        }
      } else {
        // Prism Ribbon: layered sculptural Lissajous ribbons
        const ribbons = 9;
        for (let r = 0; r < ribbons; r++) {
          const offset = r * 0.28;
          ctx.beginPath();
          for (let s = 0; s <= 120; s++) {
            const p = s / 120;
            const x =
              w * 0.5 +
              Math.sin(p * Math.PI * 2 + t * 0.9 + offset) * (w * 0.36) +
              (px - w * 0.5) * 0.16 * (r / ribbons);
            const y =
              h * 0.5 +
              Math.sin(p * Math.PI * 4 - t * 1.15 + offset * 1.4) * (h * 0.28) * factor +
              (py - h * 0.5) * 0.18 * (1 - r / ribbons);

            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          ctx.strokeStyle =
            r % 3 === 0
              ? 'rgba(59, 130, 246, 0.85)'
              : r % 3 === 1
                ? 'rgba(245, 158, 11, 0.42)'
                : 'rgba(244, 244, 245, 0.22)';
          ctx.lineWidth = r % 3 === 0 ? 1.8 : 1;
          ctx.stroke();
        }
      }

      // Draw soft expanding ripple ring on click
      for (const r of ripplesRef.current) {
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.age * Math.max(w, h) * 0.42, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - r.age / 1.2) * 0.32})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      if (!pausedRef.current && !prefersReduced) {
        t += 0.016 * (0.75 + factor * 0.35);
      }
      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      inside: true,
    };
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    ripplesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      age: 0,
    });
  };

  return (
    <section
      id="playground"
      className="border-t border-black/10 dark:border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 md:py-28">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#082EC4] dark:text-[#60A5FA] mb-3">
              03. Interactive Sketchbook
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#0A0F1F] dark:text-[#F4F7FF]">
              Play with motion physics
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8]">
              A fun side sandbox built with Canvas API to experiment with smooth transitions—move your cursor across the frame or click anywhere to send a ripple.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Motion playground presets"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E7ECF8] dark:bg-[#111A33] self-start lg:self-auto"
          >
            {MODES.map((m) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(m)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#0A0F1F] dark:text-[#060A17]'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0A0F1F] dark:hover:text-[#F4F7FF]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="playgroundModePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-white dark:bg-[#F4F7FF] rounded-lg shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{m}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Full-width interactive motion frame */}
        <div className="relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#060A17]">
          <div className="w-full h-[340px] sm:h-[420px] md:h-[460px]">
            <canvas
              ref={canvasRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => {
                pointerRef.current.inside = false;
              }}
              onClick={handleClick}
              className="w-full h-full block cursor-crosshair"
              aria-label={`Interactive ${mode} motion canvas. Move cursor or click to trigger ripple transitions.`}
            />
          </div>

          {/* Clean single-row canvas controls */}
          <div className="px-5 sm:px-6 py-4 bg-[#0C1328] border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume animation' : 'Pause animation'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-white hover:bg-[#0B3BFA] transition-colors cursor-pointer whitespace-nowrap"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{paused ? 'Play' : 'Pause'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIntensity(65);
                  setPaused(false);
                  ripplesRef.current = [];
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <label className="flex items-center gap-3">
              <span className="whitespace-nowrap">Motion intensity</span>
              <input
                type="range"
                min={25}
                max={120}
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-28 accent-[#3B82F6] cursor-pointer"
              />
              <span className="font-mono tabular-nums text-white w-8 text-right">
                {intensity}%
              </span>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
