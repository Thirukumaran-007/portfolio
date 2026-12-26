import { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Terminal, X } from 'lucide-react';

interface TopBarProps {
  name: string;
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Contact', href: '#contact' },
];

export function TopBar({ name, onOpenCommand }: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32 });

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#040508]/85 backdrop-blur-xl border-b border-white/10">
        {/* Liquid gold-to-crimson scroll hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] origin-left w-full bg-gradient-to-r from-[#F59E0B] via-[#FF6B00] to-[#E11D48]"
        />
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
          >
            {name}
          </a>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9AA3B5]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-sm"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#F59E0B] to-[#E11D48] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 ease-out"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.05] text-white hover:border-[#F59E0B]/70 hover:text-[#FBBF24] text-xs font-mono font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Command</span>
              <kbd className="text-[10px] text-white/45 font-mono">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] text-white cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-30 md:hidden bg-[#0B0D14]/98 backdrop-blur-xl border-b border-white/10 px-6 py-5 shadow-2xl"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-xl font-bold text-white py-1.5 border-b border-white/10"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommand();
                }}
                className="mt-2 w-full py-3 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#E11D48] text-white text-sm font-mono font-semibold inline-flex items-center justify-center gap-2"
              >
                <Terminal className="w-4 h-4" />
                <span>Open Command Terminal</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
