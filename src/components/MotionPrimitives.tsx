import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Frame } from 'lucide-react';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0B3BFA] via-[#3B82F6] to-[#F59E0B] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface CustomCursorProps {
  label: string | null;
}

export function CustomCursor({ label }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.4 });

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: hasLabel ? 78 : pressed ? 14 : 18,
        height: hasLabel ? 78 : pressed ? 14 : 18,
        backgroundColor: hasLabel ? '#0B3BFA' : 'rgba(11, 59, 250, 0)',
        borderColor: hasLabel ? '#0B3BFA' : 'rgba(59, 130, 246, 0.65)',
        scale: pressed ? 0.92 : 1,
      }}
      transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
    >
      <div
        className={`w-full h-full rounded-full flex items-center justify-center border ${
          hasLabel ? 'border-[#0B3BFA]' : 'border-[#3B82F6]/65'
        }`}
      >
        {hasLabel && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[11px] font-medium text-white tracking-wide whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </div>
    </motion.div>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

interface SpotlightTiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  ariaLabel?: string;
}

export function SpotlightTiltCard({
  children,
  className = '',
  onClick,
  onMouseEnter,
  onMouseLeave,
  ariaLabel,
}: SpotlightTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(useTransform(py, [0, 1], [4.5, -4.5]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-4.5, 4.5]), {
    stiffness: 220,
    damping: 26,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleEnter = () => {
    setHovered(true);
    onMouseEnter?.();
  };

  const handleLeave = () => {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
    onMouseLeave?.();
  };

  return (
    <motion.div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={`relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3BFA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4F6FB] dark:focus-visible:ring-offset-[#060A17] ${className}`}
    >
      {children}
      {/* Subtle compositor-only edge sheen on hover */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl border border-[#0B3BFA]/40 transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0 }}
      />
    </motion.div>
  );
}

interface SafeMediaFrameProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
}

export function SafeMediaFrame({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  fallbackLabel,
}: SafeMediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#060A17] via-[#0C1328] to-[#0B2475] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Frame className="w-6 h-6 text-[#60A5FA] mb-3 opacity-80" aria-hidden="true" />
        <p className="font-display font-semibold text-lg text-[#F4F7FF]">{title || alt}</p>
        {fallbackLabel && (
          <p className="mt-1 text-xs text-[#94A3B8]">{fallbackLabel}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0C1328] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

interface MarqueeRibbonProps {
  items: string[];
}

export function MarqueeRibbon({ items }: MarqueeRibbonProps) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className="marquee-container relative w-full overflow-hidden border-y border-[#0A0F1F]/10 dark:border-white/10 py-4 bg-[#0A0F1F] dark:bg-[#0C1328]"
      aria-hidden="true"
    >
      <div className="marquee-track flex items-center">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="font-display font-semibold tracking-tight text-lg md:text-xl text-white/90 px-6 whitespace-nowrap">
              {item}
            </span>
            <span className="text-[#F59E0B] text-base px-2">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({ children, className = '', delay = 0 }: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.58, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function MaskReveal({ children, delay = 0, className = '' }: MaskRevealProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
