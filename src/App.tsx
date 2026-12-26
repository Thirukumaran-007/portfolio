import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { MassIntroPage } from './components/MassIntroPage';
import { SpotlightOverlay } from './components/SpotlightOverlay';
import { TopBar } from './components/TopBar';
import { HeroDesk, type AccentTheme } from './components/HeroDesk';
import { InteractiveProjectConsole } from './components/InteractiveProjectConsole';
import { InteractiveSkillKeyboard } from './components/InteractiveSkillKeyboard';
import { TimelineAndContact } from './components/TimelineAndContact';
import { CommandTerminal } from './components/CommandTerminal';

const ACCENT_KEY = 'mass_aura_v5';
const ACCENT_ORDER: AccentTheme[] = ['orange', 'pine', 'inkblue'];

export default function App() {
  const { profile, projects } = DEFAULT_PORTFOLIO;

  const [showIntro, setShowIntro] = useState(true);
  const [accent, setAccent] = useState<AccentTheme>(() => {
    try {
      const saved = localStorage.getItem(ACCENT_KEY);
      if (saved === 'orange' || saved === 'pine' || saved === 'inkblue') return saved;
      return 'orange';
    } catch {
      return 'orange';
    }
  });

  const [terminalOpen, setTerminalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    try {
      localStorage.setItem(ACCENT_KEY, accent);
    } catch {
      // ignore
    }
  }, [accent]);

  // Global Cmd+K / Ctrl+K shortcut for Command Terminal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (showIntro) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showIntro]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCycleAccent = () => {
    setAccent((prev) => ACCENT_ORDER[(ACCENT_ORDER.indexOf(prev) + 1) % ACCENT_ORDER.length]);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast('Email copied');
    } catch {
      showToast(profile.email);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(profile.phone);
      showToast('Phone number copied');
    } catch {
      showToast(profile.phone);
    }
  };

  const handleReplayIntro = () => {
    setTerminalOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setShowIntro(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#040508] text-[#F8FAFC] relative overflow-x-clip">
        {/* Ambient molten-gold / crimson spotlight following pointer */}
        <SpotlightOverlay />

        {/* Full-screen cinematic MASS intro reveal */}
        <MassIntroPage
          visible={showIntro}
          name={profile.name}
          photoSrc={profile.heroImage}
          onEnter={() => setShowIntro(false)}
        />

        <TopBar
          name={profile.name}
          onOpenCommand={() => setTerminalOpen(true)}
        />

        <main className="relative z-10">
          <HeroDesk
            profile={profile}
            accent={accent}
            onAccentChange={setAccent}
            onOpenCommand={() => setTerminalOpen(true)}
            onCopyEmail={handleCopyEmail}
            onReplayIntro={handleReplayIntro}
          />

          <InteractiveProjectConsole projects={projects} />

          <InteractiveSkillKeyboard />

          <TimelineAndContact
            profile={profile}
            onCopyEmail={handleCopyEmail}
            onCopyPhone={handleCopyPhone}
            onReplayIntro={handleReplayIntro}
          />
        </main>

        <CommandTerminal
          open={terminalOpen}
          profile={profile}
          onClose={() => setTerminalOpen(false)}
          onNavigate={scrollToSection}
          onCycleAccent={handleCycleAccent}
          onCopyEmail={handleCopyEmail}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#0B0D14]/95 backdrop-blur-md border border-[#F59E0B]/50 text-[#FBBF24] text-xs font-mono font-semibold shadow-[0_12px_36px_rgba(0,0,0,0.65)] whitespace-nowrap"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
