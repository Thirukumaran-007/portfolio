import { useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';
import { EDITORIAL_EASE, MagneticButton, MaskReveal, SafeMediaFrame } from './MotionPrimitives';
import { HeroBackdropCanvas } from './HeroBackdropCanvas';

interface HeroSectionProps {
  profile: PortfolioProfile;
  onExploreWork: () => void;
  onCursorChange: (label: string | null) => void;
}

export function HeroSection({
  profile,
  onExploreWork,
  onCursorChange,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Scroll-linked parallax separating photo and offset blueprint frame
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const photoScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const backFrameY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const photoScrollScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.12]);

  // Smooth pointer-tracked 3D tilt + sheen highlight
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [6, -6]), {
    stiffness: 200,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), {
    stiffness: 200,
    damping: 24,
  });
  const sheenX = useTransform(px, [0, 1], ['-35%', '35%']);

  const handleFrameMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleFrameLeave = () => {
    setHovered(false);
    px.set(0.5);
    py.set(0.5);
    onCursorChange(null);
  };

  // Sync entrance cleanly right as the opening curtain lifts
  const d = 0.84;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0B3BFA] dark:bg-[#071A6B] text-white pt-24 md:pt-28"
    >
      {/* Live animated blueprint constellation grid backdrop */}
      <HeroBackdropCanvas />

      {/* Atmospheric ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-[#F59E0B]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#60A5FA]/30 blur-3xl"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left column: honest intro + mask-revealed typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <MaskReveal delay={d}>
              <p className="text-sm font-medium text-[#DBEAFE] mb-6 flex items-center flex-wrap gap-x-2.5 gap-y-1">
                <span>{profile.roleLabel}</span>
                <span aria-hidden="true" className="text-[#FBBF24]">◆</span>
                <span>{profile.location}</span>
              </p>
            </MaskReveal>

            <MaskReveal delay={d + 0.08}>
              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.01]"
                style={{ fontSize: 'clamp(2.65rem, 5.4vw, 4.75rem)' }}
              >
                Hi, I’m Thirukumaran.
              </h1>
            </MaskReveal>
            <MaskReveal delay={d + 0.16}>
              <p
                className="font-display font-bold tracking-tight text-[#FDE68A] leading-[1.06] mt-1.5"
                style={{ fontSize: 'clamp(2rem, 4.1vw, 3.4rem)' }}
              >
                I build apps, systems & IoT tools.
              </p>
            </MaskReveal>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: d + 0.26, ease: EDITORIAL_EASE }}
              className="mt-6 text-base md:text-lg leading-relaxed text-[#E0EAFF] max-w-[52ch]"
            >
              {profile.heroLead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: d + 0.34, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <MagneticButton
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0B3BFA] text-sm font-bold hover:bg-[#F59E0B] hover:text-[#060A17] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </MagneticButton>

              <a
                href={profile.resumeUrl}
                download="Thirukumaran_PS_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 py-2 text-sm font-semibold text-white hover:text-[#FDE68A] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
              >
                <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: d + 0.44 }}
              className="mt-8 text-xs text-[#BFDBFE]"
            >
              {profile.availability}
            </motion.p>
          </div>

          {/* Right column: Thirukumaran's real photo with dramatic clip-path reveal, 3D tilt, sheen sweep & counter-parallax */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[400px] sm:max-w-[420px]">
              {/* Offset animated blueprint / solar-amber backing plate */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
                animate={{ opacity: 1, x: 16, y: 16, rotate: 2.5 }}
                transition={{ duration: 0.85, delay: d + 0.28, ease: EDITORIAL_EASE }}
                style={{ y: backFrameY }}
                className="absolute inset-0 rounded-3xl border-2 border-[#FBBF24]/75 bg-[#060A17]/25 will-change-transform"
              />

              {/* Subtle rotating corner accent arc */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="hidden sm:block absolute -top-6 -left-6 w-20 h-20 rounded-full border border-dashed border-white/40 pointer-events-none"
              />

              {/* Primary interactive 3D tilt portrait frame */}
              <motion.div
                ref={frameRef}
                onClick={onExploreWork}
                onPointerMove={handleFrameMove}
                onPointerEnter={() => {
                  setHovered(true);
                  onCursorChange('Projects');
                }}
                onPointerLeave={handleFrameLeave}
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                transition={{ duration: 0.9, delay: d + 0.14, ease: EDITORIAL_EASE }}
                style={{
                  rotateX,
                  rotateY,
                  transformPerspective: 1000,
                  transformStyle: 'preserve-3d',
                }}
                className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border-2 border-white/85 bg-[#060A17] shadow-[0_30px_80px_rgba(6,10,23,0.45)] cursor-pointer group will-change-transform"
              >
                <motion.div
                  style={{ y: photoScrollY, scale: photoScrollScale }}
                  className="w-full h-full will-change-transform"
                >
                  <SafeMediaFrame
                    src={profile.heroImage}
                    alt={`Portrait of ${profile.name}`}
                    title={profile.name}
                    fallbackLabel={profile.location}
                    className="w-full h-full"
                    imgClassName="object-cover object-[36%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </motion.div>

                {/* Subtle diagonal light sheen tracking pointer */}
                <motion.div
                  aria-hidden="true"
                  style={{ x: sheenX, opacity: hovered ? 0.3 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none absolute inset-y-0 -inset-x-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12"
                />

                {/* Measured scrim for crisp caption contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060A17]/90 via-[#060A17]/40 to-transparent pointer-events-none"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <p className="font-display text-lg font-bold leading-tight">
                      {profile.name}
                    </p>
                    <p className="text-xs text-[#DBEAFE] mt-0.5">{profile.location}</p>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[#FDE68A]">
                    B.Tech IT ’28
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp bottom metrics band transitioning smoothly to Alabaster canvas */}
      <div className="relative z-10 border-t border-white/15 bg-[#082EC4]/45 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: d + 0.36, ease: EDITORIAL_EASE }}
          className="max-w-[1280px] mx-auto px-5 sm:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {profile.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: d + 0.38 + idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              className="flex flex-col gap-1"
            >
              <span className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight tabular-nums text-white">
                {metric.value}
              </span>
              <span className="text-xs md:text-sm text-[#DBEAFE]">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
