import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Copy,
  Download,
  Play,
  RotateCw,
  Terminal,
} from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';

export type AccentTheme = 'orange' | 'pine' | 'inkblue';

interface HeroDeskProps {
  profile: PortfolioProfile;
  accent: AccentTheme;
  onAccentChange: (accent: AccentTheme) => void;
  onOpenCommand: () => void;
  onCopyEmail: () => void;
  onReplayIntro: () => void;
}

const AURA_OPTIONS: { id: AccentTheme; label: string; hex: string }[] = [
  { id: 'orange', label: 'Amber Gold', hex: '#F59E0B' },
  { id: 'pine', label: 'Crimson', hex: '#E11D48' },
  { id: 'inkblue', label: 'Sapphire', hex: '#3B82F6' },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function useTrichyTime() {
  const [timeStr, setTimeStr] = useState('');
  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        setTimeStr(fmt.format(new Date()));
      } catch {
        setTimeStr('IST');
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return timeStr;
}

export function HeroDesk({
  profile,
  accent,
  onAccentChange,
  onOpenCommand,
  onCopyEmail,
  onReplayIntro,
}: HeroDeskProps) {
  const [flipped, setFlipped] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const timeStr = useTrichyTime();

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-white/10 py-10 sm:py-14 md:py-16"
    >
      {/* Subtle atmospheric jewel vignette behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[540px] h-[380px] rounded-full bg-[#F59E0B]/[0.1] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 w-[440px] h-[440px] rounded-full bg-[#E11D48]/[0.12] blur-[120px]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Smoked Glass Manifesto Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-8 cinema-glass rounded-3xl p-7 sm:p-10 md:p-12 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Specular edge line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F59E0B]/70 to-transparent"
            />

            <div>
              <p className="text-xs font-mono tracking-wider text-[#FBBF24] mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-bold text-white">{profile.name.toUpperCase()}</span>
                <span aria-hidden="true" className="text-white/30">/</span>
                <span>B.TECH IT · CLASS OF 2028</span>
                <span aria-hidden="true" className="text-white/30">/</span>
                <span className="text-white/75">{profile.location.toUpperCase()}</span>
              </p>

              <h1
                className="font-display font-black tracking-[-0.025em] text-white leading-[1.01]"
                style={{ fontSize: 'clamp(2.45rem, 5.2vw, 4.5rem)' }}
              >
                Building software that feels{' '}
                <span className="mass-title-gradient">sharp, fast & real.</span>
              </h1>

              <p className="mt-6 text-base md:text-lg leading-relaxed text-[#9AA3B5] max-w-[56ch]">
                Explore live interactive demos of my mobile, IoT, Java/MySQL, and C projects—flip my photo card for quick specs, trigger the skill keyboard, or open the command console.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.03, boxShadow: '0 0 32px rgba(245,158,11,0.4)' }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FF6B00] to-[#E11D48] text-white text-sm font-bold shadow-[0_0_24px_rgba(245,158,11,0.28)] whitespace-nowrap"
              >
                <span>Explore Live Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </motion.a>

              <a
                href={profile.resumeUrl}
                download="Thirukumaran_PS_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/15 bg-white/[0.05] text-white hover:border-[#F59E0B]/70 hover:text-[#FBBF24] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Resume PDF</span>
              </a>

              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/10 text-[#9AA3B5] hover:text-white hover:border-white/30 text-sm font-mono transition-colors cursor-pointer whitespace-nowrap"
              >
                <Terminal className="w-4 h-4" />
                <span>Run ⌘K</span>
              </button>
            </div>
          </motion.div>

          {/* Right: 3D Flippable & Draggable Cinema Portrait Pass */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1, ease: EASE }}
            className="lg:col-span-4 relative flex flex-col"
          >
            <div className="relative flex-1 min-h-[400px] sm:min-h-[440px] [perspective:1200px]">
              {/* Subtle glowing gold/crimson outer edge halo */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-[2px] rounded-[1.7rem] opacity-55 blur-[1px] pointer-events-none"
                style={{
                  background:
                    'conic-gradient(from 0deg, #F59E0B, transparent 32%, #E11D48 58%, transparent 82%, #F59E0B)',
                }}
              />

              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.18}
                whileHover={{ y: -4 }}
                whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                onClick={() => setFlipped((f) => !f)}
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 210, damping: 22 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full h-full cursor-pointer select-none"
                role="button"
                tabIndex={0}
                aria-label={
                  flipped
                    ? 'Flip card back to photo of Thirukumaran'
                    : 'Flip photo card to view quick details'
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
              >
                {/* Front: Lit real blazer photo */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="absolute inset-0 rounded-[1.6rem] overflow-hidden bg-[#0B0D14] border border-white/15 flex flex-col shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
                >
                  <div className="relative flex-1 overflow-hidden">
                    {!photoFailed ? (
                      <img
                        src={profile.heroImage}
                        alt={`Portrait of ${profile.name}`}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        onError={() => setPhotoFailed(true)}
                        className="w-full h-full object-cover object-[36%_18%] scale-[1.06]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-white font-display text-xl font-bold">
                        {profile.name}
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#040508] via-transparent to-transparent pointer-events-none"
                    />
                  </div>

                  <div className="px-5 py-4 bg-[#0B0D14] flex items-center justify-between gap-2 text-white border-t border-white/10">
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm sm:text-base leading-tight text-white">
                        {profile.name}
                      </p>
                      <p className="font-mono text-[10px] text-[#FBBF24] mt-0.5">
                        Drag or click to flip
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-white font-mono text-[10px] shrink-0">
                      <RotateCw className="w-3 h-3" />
                      <span>Specs</span>
                    </span>
                  </div>
                </div>

                {/* Back: Smoked Crimson/Gold Spec Card */}
                <div
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  className="absolute inset-0 rounded-[1.6rem] bg-gradient-to-br from-[#1B120C] via-[#120C14] to-[#1A0912] text-white border border-[#F59E0B]/40 p-6 flex flex-col justify-between shadow-[0_24px_64px_rgba(0,0,0,0.75)]"
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#FBBF24]">
                    <span>SPEC SHEET</span>
                    <span className="inline-flex items-center gap-1 text-white/75">
                      <RotateCw className="w-3 h-3" />
                      <span>Photo</span>
                    </span>
                  </div>

                  <div className="space-y-4 my-auto py-4">
                    <div className="border-b border-white/10 pb-3">
                      <p className="text-[10px] font-mono text-white/50">College</p>
                      <p className="text-sm font-semibold mt-0.5">
                        M. Kumarasamy College of Engineering
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 border-b border-white/10 pb-3">
                      <div>
                        <p className="text-[10px] font-mono text-white/50">Degree</p>
                        <p className="text-sm font-semibold mt-0.5">B.Tech IT ’28</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono text-white/50">CGPA</p>
                        <p className="text-sm font-mono font-semibold tabular-nums mt-0.5 text-[#FBBF24]">
                          7.7 / 10.0
                        </p>
                      </div>
                    </div>
                    <div className="border-b border-white/10 pb-3">
                      <p className="text-[10px] font-mono text-white/50">Hackathon Win</p>
                      <p className="text-sm font-semibold mt-0.5">
                        1st Prize · Fabriquathon 2026
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCopyEmail();
                    }}
                    className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D48] text-white text-xs font-mono font-bold inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Sleek bottom control strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5"
        >
          {/* Draggable Fabriquathon highlight */}
          <motion.div
            drag
            dragSnapToOrigin
            whileHover={{ y: -2 }}
            whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
            className="lg:col-span-4 cinema-glass rounded-2xl px-5 py-4 flex items-center justify-between gap-4 cursor-grab select-none"
          >
            <div>
              <p className="text-[10px] font-mono text-[#FBBF24]">
                NATIONAL HACKATHON WINNER
              </p>
              <p className="font-display text-base sm:text-lg font-bold text-white mt-0.5">
                1st Prize · Fabriquathon ’26
              </p>
            </div>
            <span className="font-mono text-xs text-white/60 shrink-0">24H IoT</span>
          </motion.div>

          {/* Live Trichy Time */}
          <div className="lg:col-span-3 cinema-glass rounded-2xl px-5 py-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-mono text-[#9AA3B5]">TRICHY · IST</p>
              <p className="font-mono text-base font-semibold tabular-nums text-white mt-0.5">
                {timeStr || '—'}
              </p>
            </div>
          </div>

          {/* Aura Accent & Replay Intro */}
          <div className="sm:col-span-2 lg:col-span-5 cinema-glass rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-[#9AA3B5]">AURA</span>
              <div className="flex items-center gap-2">
                {AURA_OPTIONS.map((opt) => {
                  const active = accent === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onAccentChange(opt.id)}
                      aria-label={`Switch aura to ${opt.label}`}
                      aria-pressed={active}
                      className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                        active
                          ? 'ring-2 ring-offset-2 ring-white ring-offset-[#0B0D14] scale-110'
                          : 'opacity-65 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: opt.hex }}
                    />
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.06] text-white hover:border-[#F59E0B] hover:text-[#FBBF24] text-xs font-mono transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3 h-3" />
              <span>Replay Intro</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
