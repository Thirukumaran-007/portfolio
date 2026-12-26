import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Play,
  Send,
} from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';

interface TimelineAndContactProps {
  profile: PortfolioProfile;
  onCopyEmail: () => void;
  onCopyPhone: () => void;
  onReplayIntro: () => void;
}

type ChapterKey = 'honors' | 'education' | 'leadership' | 'certifications';

const CHAPTERS: { id: ChapterKey; label: string }[] = [
  { id: 'honors', label: 'Honors & Hackathons' },
  { id: 'education', label: 'Education' },
  { id: 'leadership', label: 'Leadership Skills' },
  { id: 'certifications', label: 'Certifications' },
];

export function TimelineAndContact({
  profile,
  onCopyEmail,
  onCopyPhone,
  onReplayIntro,
}: TimelineAndContactProps) {
  const [chapter, setChapter] = useState<ChapterKey>('honors');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* Chaptered Timeline */}
      <section
        id="timeline"
        className="border-t border-white/10 py-20 md:py-24 scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#FBBF24] mb-2">
                MILESTONES & BACKGROUND
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Journey so far
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Portfolio background sections"
              className="flex flex-wrap items-center gap-1 p-1 rounded-full border border-white/10 bg-white/[0.04]"
            >
              {CHAPTERS.map((c) => {
                const active = chapter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setChapter(c.id)}
                    className={`relative px-4 py-2 rounded-full text-xs font-mono font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-[#050608] font-bold' : 'text-[#9AA3B5] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="chapterTabSlider"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 bg-gradient-to-r from-[#F59E0B] to-[#FF8A00] rounded-full"
                      />
                    )}
                    <span className="relative z-10">{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cinema-glass rounded-3xl p-6 sm:p-8 md:p-10 min-h-[280px]">
            <AnimatePresence mode="wait">
              {chapter === 'honors' && (
                <motion.div
                  key="honors"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="divide-y divide-white/10"
                >
                  {profile.honors.map((h, i) => (
                    <div
                      key={h.title}
                      className="py-5 first:pt-0 last:pb-0 flex items-baseline gap-5"
                    >
                      <span className="font-mono text-xs text-[#FBBF24] tabular-nums shrink-0">
                        0{i + 1}.
                      </span>
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-white">
                          {h.title}
                        </h3>
                        <p className="text-sm text-[#9AA3B5] mt-1 leading-relaxed">
                          {h.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {chapter === 'education' && (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {profile.education.map((edu) => (
                    <div
                      key={edu.institution}
                      className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 space-y-2 hover:border-[#F59E0B]/40 transition-colors"
                    >
                      <p className="font-mono text-xs text-[#FBBF24] tabular-nums">
                        {edu.period}
                      </p>
                      <h3 className="font-display text-xl font-bold text-white">
                        {edu.institution}
                      </h3>
                      <p className="text-sm text-white/85">{edu.degree}</p>
                      <p className="font-mono text-xs text-[#9AA3B5] tabular-nums pt-3 border-t border-white/10">
                        {edu.score} · {edu.location}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {chapter === 'leadership' && (
                <motion.div
                  key="leadership"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {profile.experiences.map((exp, idx) => (
                    <div
                      key={exp.role}
                      className={`rounded-2xl border p-6 space-y-2 ${
                        idx === 0
                          ? 'bg-gradient-to-br from-[#F59E0B]/12 to-transparent border-[#F59E0B]/35'
                          : 'bg-gradient-to-br from-[#E11D48]/12 to-transparent border-[#E11D48]/35'
                      }`}
                    >
                      <p
                        className={`font-mono text-xs font-semibold ${
                          idx === 0 ? 'text-[#FBBF24]' : 'text-[#FB7185]'
                        }`}
                      >
                        {exp.period}
                      </p>
                      <h3 className="font-display text-xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-mono text-white/60">
                        {exp.organization}
                      </p>
                      <p className="text-sm text-[#B6BFD0] pt-2 leading-relaxed">
                        {exp.note}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}

              {chapter === 'certifications' && (
                <motion.div
                  key="certifications"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {profile.certifications.map((group) => (
                    <div
                      key={group.label}
                      className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 space-y-3"
                    >
                      <h3 className="font-mono text-xs font-semibold text-[#FBBF24]">
                        {group.label.toUpperCase()}
                      </h3>
                      <ul className="space-y-2.5 text-sm text-white/90 leading-relaxed">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Contact Desk */}
      <section
        id="contact"
        className="border-t border-white/10 py-20 md:py-24 scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs tracking-wider text-[#FBBF24]">
              DIRECT CONTACT
            </p>
            <h2
              className="font-display font-black tracking-tight text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.8rem)' }}
            >
              Let’s build something <span className="mass-title-gradient">memorable.</span>
            </h2>
            <p className="text-base text-[#9AA3B5] max-w-[46ch] leading-relaxed">
              Reach out for software engineering internships, mobile & IoT prototypes, hackathons, or collaborative projects.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-sm sm:text-base font-medium text-white hover:text-[#FBBF24] underline decoration-[#F59E0B]/40 underline-offset-4 break-all"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/[0.05] text-[11px] font-mono text-white hover:border-[#F59E0B] cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm font-mono text-[#9AA3B5]">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="tabular-nums hover:text-white"
                >
                  {profile.phone}
                </a>
                <button
                  type="button"
                  onClick={onCopyPhone}
                  className="text-xs underline underline-offset-4 hover:text-[#FBBF24] cursor-pointer"
                >
                  Copy number
                </button>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {profile.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 bg-white/[0.05] text-xs font-mono text-white hover:border-[#F59E0B] hover:text-[#FBBF24] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                download="Thirukumaran_PS_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#050608] text-xs font-mono font-bold hover:bg-[#F59E0B] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 cinema-glass rounded-3xl p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-10 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-[#F59E0B]/20 text-[#FBBF24] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Message received
                  </h3>
                  <p className="text-sm text-[#9AA3B5] max-w-sm mx-auto">
                    For the fastest reply, email directly at{' '}
                    <span className="font-mono text-white">{profile.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-full bg-white/10 text-xs font-mono text-white cursor-pointer"
                  >
                    Send another note
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="block text-xs font-mono text-[#9AA3B5] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="c-name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#F59E0B]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-email"
                        className="block text-xs font-mono text-[#9AA3B5] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#F59E0B]"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="c-msg"
                      className="block text-xs font-mono text-[#9AA3B5] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Internship role, project idea, or hackathon invite..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#F59E0B] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FF6B00] to-[#E11D48] text-white text-sm font-bold hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Quiet minimal footer */}
      <footer className="border-t border-white/10 bg-[#040508]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#9AA3B5]">
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </span>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-white hover:border-[#F59E0B] hover:text-[#FBBF24] transition-colors cursor-pointer"
          >
            <Play className="w-3 h-3" />
            <span>Replay Intro</span>
          </button>
        </div>
      </footer>
    </>
  );
}
