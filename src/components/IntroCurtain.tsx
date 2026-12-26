import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface IntroCurtainProps {
  name: string;
  photoSrc?: string;
  onComplete?: () => void;
}

export function IntroCurtain({ name, photoSrc, onComplete }: IntroCurtainProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 880;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[100] bg-[#060A17] text-white flex flex-col items-center justify-center px-6 overflow-hidden"
        >
          {/* Subtle architectural blueprint grid */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(59,130,246,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.28) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />

          <div className="relative z-10 text-center max-w-3xl w-full flex flex-col items-center">
            {photoSrc && (
              <motion.div
                initial={{ scale: 0.72, opacity: 0, rotate: -6 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
                className="relative mb-6 w-20 h-20 sm:w-24 sm:h-24 rounded-full p-[3px] bg-gradient-to-tr from-[#0B3BFA] via-[#60A5FA] to-[#F59E0B] shadow-[0_0_40px_rgba(11,59,250,0.45)]"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-[#0C1328]">
                  <img
                    src={photoSrc}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[38%_18%] scale-110"
                  />
                </div>
              </motion.div>
            )}

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.48, delay: 0.06, ease: EDITORIAL_EASE }}
                className="font-mono text-xs tracking-wide text-[#93C5FD] mb-3"
              >
                Portfolio · 2026
              </motion.p>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.6, delay: 0.12, ease: EDITORIAL_EASE }}
                className="font-display font-bold tracking-tight text-white leading-none"
                style={{ fontSize: 'clamp(2.2rem, 6.5vw, 5rem)' }}
              >
                {name}
              </motion.h1>
            </div>

            <div className="mt-9 w-full max-w-xs">
              <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#3B82F6] to-[#F59E0B] origin-left"
                  style={{ scaleX: progress / 100 }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] tabular-nums text-white/60">
                <span>Loading portfolio</span>
                <span>{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
