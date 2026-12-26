import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Terminal, X } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';

interface CommandTerminalProps {
  open: boolean;
  profile: PortfolioProfile;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onCycleAccent: () => void;
  onCopyEmail: () => void;
}

interface LogLine {
  type: 'cmd' | 'out';
  text: string;
}

const QUICK_COMMANDS = [
  'whoami',
  'projects',
  'skills',
  'awards',
  'leadership',
  'theme',
  'resume',
];

export function CommandTerminal({
  open,
  profile,
  onClose,
  onNavigate,
  onCycleAccent,
  onCopyEmail,
}: CommandTerminalProps) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<LogLine[]>([
    { type: 'out', text: 'Welcome! Type "help" or click any command below.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLines([{ type: 'out', text: 'Cleared. Type "help" for commands.' }]);
      setInput('');
      return;
    }

    let reply = '';
    switch (cmd) {
      case 'help':
        reply =
          'Commands: whoami · projects · skills · awards · leadership · resume · contact · theme · clear';
        break;
      case 'whoami':
        reply = `${profile.name} — B.Tech IT (Expected 2028), M. Kumarasamy College of Engineering · Trichy, Tamil Nadu`;
        break;
      case 'projects':
        reply =
          '01. Aegis (Mobile & IoT) · 02. Automated Management Systems (Java/MySQL) · 03. Image History Viewer Engine (C/DSA). Jumping to #projects...';
        window.setTimeout(() => {
          onNavigate('projects');
          onClose();
        }, 500);
        break;
      case 'skills':
        reply =
          'Python, Java, C++, C, JavaScript, React.js, SQL, MySQL, Git, GitHub, NumPy, Pandas, Mobile Dev, DSA, DBMS, OS, IoT. Jumping to #skills...';
        window.setTimeout(() => {
          onNavigate('skills');
          onClose();
        }, 500);
        break;
      case 'awards':
        reply =
          'Winner (1st Prize) — Fabriquathon 2026 · Student of the Month (Feb 2025) · TCS CodeVita S13 · HackFest 2K26 · SYMPO-2K26.';
        break;
      case 'leadership':
        reply =
          'President — Mobile App Development Club (ISTE, term role) · Former Google Student Ambassador (GSA).';
        break;
      case 'contact':
        onCopyEmail();
        reply = `Copied email: ${profile.email} · Phone: ${profile.phone}`;
        break;
      case 'resume':
        reply = 'Opening PDF resume...';
        window.open(profile.resumeUrl, '_blank', 'noreferrer');
        break;
      case 'theme':
        onCycleAccent();
        reply = 'Cycled stage aura between Amber Gold, Crimson, and Sapphire.';
        break;
      default:
        reply = `Unknown command "${cmd}". Try: help, whoami, projects, skills, awards, leadership, theme.`;
    }

    setLines((prev) => [...prev, { type: 'cmd', text: cmd }, { type: 'out', text: reply }]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive command terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#0B0D14]/95 backdrop-blur-xl text-[#F8FAFC] border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
          >
            {/* Bar */}
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between text-xs font-mono text-[#9AA3B5]">
              <span className="inline-flex items-center gap-2 text-white">
                <Terminal className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>thirukumaran-desk</span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="p-1 rounded hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick action buttons */}
            <div className="px-4 py-2.5 border-b border-white/10 flex flex-wrap gap-1.5">
              {QUICK_COMMANDS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => runCommand(q)}
                  className="px-2.5 py-1 rounded bg-white/[0.06] hover:bg-[#F59E0B] hover:text-[#050608] text-white text-[11px] font-mono transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Output log */}
            <div className="p-4 space-y-2.5 max-h-[260px] overflow-y-auto font-mono text-xs leading-relaxed">
              {lines.map((line, i) => (
                <div
                  key={`${line.type}-${i}`}
                  className={
                    line.type === 'cmd'
                      ? 'text-white flex items-center gap-2'
                      : 'text-[#C2C9D6] pl-4'
                  }
                >
                  {line.type === 'cmd' && (
                    <ArrowRight className="w-3 h-3 text-[#F59E0B] shrink-0" />
                  )}
                  <span>{line.text}</span>
                </div>
              ))}
            </div>

            {/* Prompt input */}
            <form
              onSubmit={handleSubmit}
              className="px-4 py-3 border-t border-white/10 flex items-center gap-2 bg-black/40"
            >
              <span className="font-mono text-xs text-[#F59E0B]">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command (e.g. projects, awards, theme)..."
                className="flex-1 bg-transparent text-xs font-mono text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1 rounded bg-[#F59E0B] text-[#050608] font-bold text-[11px] font-mono hover:bg-[#FBBF24] transition-colors cursor-pointer"
              >
                Run
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
