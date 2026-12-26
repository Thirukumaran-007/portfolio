import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface MassIntroPageProps {
  visible: boolean;
  name: string;
  photoSrc: string;
  onEnter: () => void;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Deterministic golden/crimson drifting spark embers (pure CSS GPU transform)
const EMBERS = [
  { left: '8%', size: 3, dur: '6.8s', delay: '0s', x: '24px', color: '#FBBF24' },
  { left: '16%', size: 4, dur: '8.4s', delay: '1.2s', x: '-20px', color: '#F59E0B' },
  { left: '25%', size: 2, dur: '7.1s', delay: '0.4s', x: '30px', color: '#FB7185' },
  { left: '34%', size: 3, dur: '9.2s', delay: '2.1s', x: '-16px', color: '#FDE68A' },
  { left: '43%', size: 2, dur: '6.5s', delay: '0.9s', x: '22px', color: '#F59E0B' },
  { left: '54%', size: 4, dur: '8.8s', delay: '1.6s', x: '-28px', color: '#E11D48' },
  { left: '63%', size: 3, dur: '7.6s', delay: '0.2s', x: '18px', color: '#FBBF24' },
  { left: '72%', size: 2, dur: '6.9s', delay: '2.5s', x: '-24px', color: '#FB7185' },
  { left: '81%', size: 4, dur: '9.0s', delay: '0.7s', x: '20px', color: '#F59E0B' },
  { left: '89%', size: 3, dur: '7.4s', delay: '1.9s', x: '-18px', color: '#FDE68A' },
  { left: '12%', size: 2, dur: '8.2s', delay: '3.1s', x: '16px', color: '#E11D48' },
  { left: '48%', size: 3, dur: '7.9s', delay: '2.8s', x: '-14px', color: '#FBBF24' },
  { left: '68%', size: 2, dur: '6.2s', delay: '1.4s', x: '26px', color: '#F59E0B' },
  { left: '94%', size: 3, dur: '8.6s', delay: '0.5s', x: '-22px', color: '#FB7185' },
];

export function MassIntroPage({
  visible,
  name,
  photoSrc,
  onEnter,
}: MassIntroPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  // Smooth interactive 3D steelbook tilt on portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });

  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onEnter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [visible, onEnter]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const parts = name.trim().toUpperCase().split(/\s+/);
  const firstName = parts[0] || name.toUpperCase();
  const initials = parts.slice(1).join(' ');
  const nameLetters = Array.from(firstName);
  const initialTokens = parts.slice(1);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio intro screen"
          onMouseMove={handleStageMove}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, delay: 0.25 },
          }}
          className="fixed inset-0 z-[100] bg-[#040508] text-white overflow-hidden select-none"
        >
          {/* Twin counter-sweeping stage spotlight beams */}
          <div
            aria-hidden="true"
            className="intro-beam pointer-events-none absolute -top-1/3 left-[12%] w-[440px] h-[165%] bg-gradient-to-b from-[#F59E0B]/32 via-[#FF6B00]/14 to-transparent blur-3xl"
          />
          <div
            aria-hidden="true"
            className="intro-beam-right pointer-events-none absolute -top-1/3 right-[10%] w-[420px] h-[165%] bg-gradient-to-b from-[#E11D48]/30 via-[#3B82F6]/14 to-transparent blur-3xl"
          />

          {/* Ambient corner depth pools */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-24 w-[580px] h-[580px] rounded-full bg-[#E11D48]/24 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#1D4ED8]/24 blur-[130px]"
          />

          {/* Floating ember spark particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {EMBERS.map((em, i) => (
              <span
                key={i}
                className="intro-ember absolute -bottom-4 rounded-full"
                style={{
                  left: em.left,
                  width: `${em.size}px`,
                  height: `${em.size}px`,
                  backgroundColor: em.color,
                  boxShadow: `0 0 ${em.size * 4}px ${em.color}`,
                  ['--ember-dur' as string]: em.dur,
                  ['--ember-delay' as string]: em.delay,
                  ['--ember-x' as string]: em.x,
                }}
              />
            ))}
          </div>

          {/* One-shot horizontal anamorphic lens flare flash on open */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0.95 }}
            animate={{ scaleX: [0, 1.3, 1.6], opacity: [0.95, 0.75, 0] }}
            transition={{ duration: 1.15, ease: EASE }}
            className="pointer-events-none absolute left-0 right-0 top-[48%] h-[2px] z-30 origin-center bg-gradient-to-r from-transparent via-[#FDE68A] to-transparent shadow-[0_0_32px_6px_rgba(245,158,11,0.75)]"
          />

          {/* One-shot kinetic radial shockwave ring on open */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.15, opacity: 0.7 }}
            animate={{ scale: 2.8, opacity: 0 }}
            transition={{ duration: 1.35, delay: 0.08, ease: EASE }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border-2 border-[#F59E0B]/70 shadow-[0_0_48px_rgba(245,158,11,0.35)]"
          />

          {/* Crisp background perspective hairlines */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
              backgroundSize: '84px 84px',
            }}
          />

          {/* Main full-bleed cinematic composition */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{ scale: 1.14, filter: 'blur(14px)', opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative z-20 w-full h-full max-w-[1380px] mx-auto px-5 sm:px-10 py-6 sm:py-10 flex flex-col justify-between"
          >
            {/* Top cinema letterbox frame bar */}
            <motion.div
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="flex items-center justify-between text-[11px] sm:text-xs font-mono tracking-[0.2em] text-white/60 border-b border-white/10 pb-3.5"
            >
              <span className="flex items-center gap-2.5">
                <span className="inline-block w-5 h-[1.5px] bg-[#F59E0B]" />
                <span>TRICHY · INDIA</span>
              </span>
              <span className="tabular-nums text-[#FBBF24]/90">PORTFOLIO 2026</span>
            </motion.div>

            {/* Center dramatic hero reveal: FULL unclipped name + 3D tilt portrait */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center my-auto py-4">
              {/* Left: FULL NAME Slam-Reveal Lockup (8 cols so every single letter breathes!) */}
              <div className="lg:col-span-8 space-y-4 sm:space-y-5 text-center lg:text-left [perspective:900px]">
                <motion.div
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, delay: 0.22, ease: EASE }}
                  className="inline-flex items-center justify-center lg:justify-start gap-3 font-mono text-[11px] sm:text-xs tracking-[0.24em] text-[#FBBF24]"
                >
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
                    className="hidden sm:inline-block w-10 h-[2px] origin-left bg-gradient-to-r from-[#F59E0B] to-[#E11D48]"
                  />
                  <span>B.TECH IT · DEVELOPER & BUILDER</span>
                </motion.div>

                {/* FULL NAME: Letter-by-letter 3D slam reveal with zero clipping */}
                <h1
                  aria-label={name}
                  className="font-display font-black uppercase leading-[1.04] tracking-[-0.025em]"
                >
                  {/* Line 1: THIRUKUMARAN — every letter guaranteed to fit cleanly on mobile & desktop */}
                  <span
                    className="block whitespace-nowrap drop-shadow-[0_10px_28px_rgba(245,158,11,0.28)]"
                    style={{ fontSize: 'clamp(1.7rem, 4.45vw, 4.25rem)' }}
                  >
                    {nameLetters.map((char, i) => (
                      <motion.span
                        key={`${char}-${i}`}
                        aria-hidden="true"
                        initial={{
                          opacity: 0,
                          y: 44,
                          rotateX: -82,
                          scale: 1.18,
                          filter: 'blur(8px)',
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          rotateX: 0,
                          scale: 1,
                          filter: 'blur(0px)',
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 250,
                          damping: 20,
                          delay: 0.28 + i * 0.042,
                        }}
                        className="inline-block mass-title-gradient origin-bottom will-change-transform"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>

                  {/* Line 2: P S — flanking laser bars + bold metallic slam */}
                  {initials && (
                    <span
                      className="mt-2 sm:mt-3 flex items-center justify-center lg:justify-start gap-4 sm:gap-5"
                      style={{ fontSize: 'clamp(1.55rem, 3.6vw, 3.1rem)' }}
                    >
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.78, ease: EASE }}
                        className="h-[2.5px] w-10 sm:w-20 origin-right bg-gradient-to-r from-transparent via-[#F59E0B] to-[#E11D48] rounded-full"
                      />
                      <span className="inline-flex items-center gap-3 sm:gap-4 tracking-[0.26em] text-white">
                        {initialTokens.map((tok, i) => (
                          <motion.span
                            key={`${tok}-${i}`}
                            aria-hidden="true"
                            initial={{
                              opacity: 0,
                              scale: 1.9,
                              y: 18,
                              filter: 'blur(10px)',
                            }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                              y: 0,
                              filter: 'blur(0px)',
                            }}
                            transition={{
                              type: 'spring',
                              stiffness: 260,
                              damping: 18,
                              delay: 0.84 + i * 0.12,
                            }}
                            className="inline-block text-white drop-shadow-[0_0_24px_rgba(245,158,11,0.55)]"
                          >
                            {tok}
                          </motion.span>
                        ))}
                      </span>
                      <motion.span
                        aria-hidden="true"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.88, ease: EASE }}
                        className="h-[2.5px] flex-1 max-w-[140px] origin-left bg-gradient-to-r from-[#E11D48] via-[#F59E0B] to-transparent rounded-full"
                      />
                    </span>
                  )}
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 1.02, ease: EASE }}
                  className="text-sm sm:text-base text-[#B6BFD0] max-w-[46ch] mx-auto lg:mx-0 leading-relaxed pt-1"
                >
                  Mobile apps, IoT emergency alerts, Java/MySQL engines, and zero-latency C data structures—built from scratch and ready to explore live.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.72, delay: 1.15, ease: EASE }}
                  className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-5"
                >
                  <motion.button
                    type="button"
                    whileHover={{
                      scale: 1.06,
                      boxShadow: '0 0 48px rgba(245,158,11,0.65), 0 0 22px rgba(225,29,72,0.45)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onEnter}
                    className="mass-btn-glare relative overflow-hidden group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FF6B00] to-[#E11D48] text-white font-display font-extrabold text-sm sm:text-base tracking-wider cursor-pointer shadow-[0_0_32px_rgba(245,158,11,0.42)]"
                  >
                    <span className="relative z-10">ENTER PORTFOLIO</span>
                    <ArrowRight className="relative z-10 w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </motion.button>

                  <span className="hidden sm:inline font-mono text-[11px] tracking-wider text-white/45">
                    or press Enter
                  </span>
                </motion.div>
              </div>

              {/* Right: 3D Steelbook Tilt Portrait Plate with Double Halo & Viewfinder Brackets */}
              <motion.div
                initial={{ scale: 0.86, opacity: 0, rotate: -3 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 150, damping: 20, delay: 0.42 }}
                className="lg:col-span-4 flex justify-center lg:justify-end [perspective:1100px]"
              >
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  className="relative w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[350px] aspect-[4/5]"
                >
                  {/* Outer counter-rotating crimson/sapphire energy ring */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-4 rounded-[2.2rem] opacity-40 blur-[6px] pointer-events-none"
                    style={{
                      background:
                        'conic-gradient(from 90deg, #E11D48, transparent 28%, #3B82F6 58%, transparent 82%, #E11D48)',
                    }}
                  />

                  {/* Inner rotating molten gold/crimson rim halo */}
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    className="absolute -inset-[3px] rounded-[1.8rem] opacity-85 blur-[1px] pointer-events-none"
                    style={{
                      background:
                        'conic-gradient(from 0deg, #F59E0B, transparent 32%, #E11D48 56%, transparent 84%, #F59E0B)',
                    }}
                  />

                  {/* Corner cinema viewfinder brackets snapping in */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0, x: -12, y: -12 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.9, ease: EASE }}
                    className="pointer-events-none absolute -top-2.5 -left-2.5 w-6 h-6 border-t-2 border-l-2 border-[#FBBF24] rounded-tl-md z-20"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0, x: 12, y: -12 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.9, ease: EASE }}
                    className="pointer-events-none absolute -top-2.5 -right-2.5 w-6 h-6 border-t-2 border-r-2 border-[#FBBF24] rounded-tr-md z-20"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0, x: -12, y: 12 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.9, ease: EASE }}
                    className="pointer-events-none absolute -bottom-2.5 -left-2.5 w-6 h-6 border-b-2 border-l-2 border-[#FB7185] rounded-bl-md z-20"
                  />
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0, x: 12, y: 12 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.9, ease: EASE }}
                    className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-2 border-r-2 border-[#FB7185] rounded-br-md z-20"
                  />

                  {/* Photo card body */}
                  <div className="relative w-full h-full rounded-[1.65rem] overflow-hidden bg-[#0B0D14] border border-white/20 shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
                    {!imgFailed ? (
                      <motion.img
                        src={photoSrc}
                        alt={`Portrait of ${name}`}
                        referrerPolicy="no-referrer"
                        initial={{ scale: 1.24, filter: 'contrast(1.12) brightness(0.7)' }}
                        animate={{ scale: 1.05, filter: 'contrast(1.04) brightness(1)' }}
                        transition={{ duration: 2.2, ease: EASE }}
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover object-[36%_18%]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-4 text-center font-display text-xl font-bold">
                        {name}
                      </div>
                    )}

                    {/* Diagonal sweeping glass light sheen */}
                    <div
                      aria-hidden="true"
                      className="mass-photo-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />

                    {/* Cinema rim gradient vignette */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#040508]/90 via-transparent to-[#040508]/20 pointer-events-none"
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 1.05, ease: EASE }}
                      className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-white/90"
                    >
                      <span>Fabriquathon ’26</span>
                      <span className="text-[#FBBF24] font-bold">1st Prize</span>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Bottom cinema frame line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
              className="flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono text-white/50 border-t border-white/10 pt-3.5"
            >
              <span>M. Kumarasamy College of Engineering</span>
              <span>Interactive Showcase · Live Project Demos</span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
