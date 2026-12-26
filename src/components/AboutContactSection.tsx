import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Moon,
  PencilLine,
  Send,
  Sun,
} from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio';
import { EDITORIAL_EASE, MagneticButton, RevealBlock } from './MotionPrimitives';

interface AboutContactSectionProps {
  profile: PortfolioProfile;
  isDark: boolean;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onCopyPhone: () => void;
  onOpenCustomize: () => void;
}

export function AboutContactSection({
  profile,
  isDark,
  onToggleTheme,
  onCopyEmail,
  onCopyPhone,
  onOpenCustomize,
}: AboutContactSectionProps) {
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
      {/* About: Summary, Leadership, Education, Honors & Certifications */}
      <section
        id="about"
        className="border-t border-black/10 dark:border-white/10 scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 md:py-28 space-y-20">
          {/* Top split: Summary + Leadership & Experience */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <RevealBlock className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#082EC4] dark:text-[#60A5FA]">
                04. About & Leadership Skills
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0F1F] dark:text-[#F4F7FF] leading-tight">
                {profile.aboutHeading}
              </h2>
              <p className="text-base leading-relaxed text-[#475569] dark:text-[#94A3B8] max-w-[58ch]">
                {profile.aboutParagraphOne}
              </p>
              <p className="text-base leading-relaxed text-[#475569] dark:text-[#94A3B8] max-w-[58ch]">
                {profile.aboutParagraphTwo}
              </p>

              <div className="pt-2">
                <a
                  href={profile.resumeUrl}
                  download="Thirukumaran_PS_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 dark:border-white/15 text-sm font-medium text-[#0A0F1F] dark:text-[#F4F7FF] hover:border-[#0B3BFA] hover:text-[#0B3BFA] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full Resume (PDF)</span>
                </a>
              </div>
            </RevealBlock>

            {/* Leadership Skills & Community Roles */}
            <RevealBlock delay={0.08} className="lg:col-span-6">
              <h3 className="text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-5">
                Leadership Skills & Campus Roles
              </h3>
              <div className="border-t border-black/10 dark:border-white/10">
                {profile.experiences.map((exp) => (
                  <div
                    key={`${exp.period}-${exp.role}`}
                    className="py-6 border-b border-black/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-3"
                  >
                    <p className="sm:col-span-4 font-mono text-xs text-[#475569] dark:text-[#94A3B8] tabular-nums pt-1">
                      {exp.period}
                    </p>
                    <div className="sm:col-span-8">
                      <h4 className="font-display text-lg font-semibold text-[#0A0F1F] dark:text-[#F4F7FF]">
                        {exp.role}
                      </h4>
                      <p className="text-xs text-[#082EC4] dark:text-[#60A5FA] mt-0.5">
                        {exp.organization}
                      </p>
                      <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-2 leading-relaxed">
                        {exp.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealBlock>
          </div>

          {/* Second split: Education & Certifications + Honors & Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-12 border-t border-black/10 dark:border-white/10">
            <RevealBlock className="lg:col-span-6 space-y-12">
              <div>
                <h3 className="text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-5">
                  Education
                </h3>
                <div className="border-t border-black/10 dark:border-white/10">
                  {profile.education.map((edu) => (
                    <div
                      key={edu.institution}
                      className="py-6 border-b border-black/10 dark:border-white/10 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-lg font-semibold text-[#0A0F1F] dark:text-[#F4F7FF]">
                          {edu.institution}
                        </h4>
                        <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8] tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm text-[#0A0F1F]/85 dark:text-[#F4F7FF]/85">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-[#475569] dark:text-[#94A3B8] tabular-nums">
                        {edu.score} <span aria-hidden="true">·</span> {edu.location}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-5">
                  Certifications
                </h3>
                <div className="space-y-5">
                  {profile.certifications.map((group) => (
                    <div key={group.label}>
                      <p className="text-xs font-semibold text-[#082EC4] dark:text-[#60A5FA] mb-2">
                        {group.label}
                      </p>
                      <ul className="space-y-2 text-sm text-[#0A0F1F]/85 dark:text-[#F4F7FF]/85 leading-relaxed">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.08} className="lg:col-span-6">
              <h3 className="text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-5">
                Honors & Achievements
              </h3>
              <div className="border-t border-black/10 dark:border-white/10">
                {profile.honors.map((honor, idx) => (
                  <div
                    key={honor.title}
                    className="py-5 border-b border-black/10 dark:border-white/10 flex items-baseline gap-4"
                  >
                    <span className="font-mono text-xs text-[#082EC4] dark:text-[#60A5FA] tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <div>
                      <h4 className="font-display text-base font-semibold text-[#0A0F1F] dark:text-[#F4F7FF]">
                        {honor.title}
                      </h4>
                      <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1 leading-relaxed">
                        {honor.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section
        id="contact"
        className="border-t border-black/10 dark:border-white/10 bg-[#E7ECF8]/50 dark:bg-[#080E20] scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <RevealBlock className="lg:col-span-6 space-y-6">
              <p className="text-sm font-medium text-[#082EC4] dark:text-[#60A5FA]">
                05. Get in Touch
              </p>
              <h2
                className="font-display font-semibold tracking-tight text-[#0A0F1F] dark:text-[#F4F7FF] leading-[1.06]"
                style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.8rem)' }}
              >
                Let’s build something dependable together
              </h2>
              <p className="text-base text-[#475569] dark:text-[#94A3B8] max-w-[46ch] leading-relaxed">
                Available for software engineering internships, mobile & IoT prototypes, hackathons, and full-stack product collaborations.
              </p>

              <div className="pt-2 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-display font-semibold text-xl sm:text-2xl text-[#0A0F1F] dark:text-[#F4F7FF] hover:text-[#0B3BFA] dark:hover:text-[#60A5FA] transition-colors underline decoration-[#0B3BFA]/40 underline-offset-8 break-all"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-black/5 dark:bg-white/10 text-[#0A0F1F] dark:text-[#F4F7FF] hover:bg-[#0B3BFA] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm text-[#475569] dark:text-[#94A3B8]">
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="font-mono tabular-nums hover:text-[#0A0F1F] dark:hover:text-[#F4F7FF] transition-colors"
                  >
                    {profile.phone}
                  </a>
                  <button
                    type="button"
                    onClick={onCopyPhone}
                    aria-label="Copy phone number"
                    className="text-xs underline underline-offset-4 hover:text-[#0B3BFA] transition-colors cursor-pointer"
                  >
                    Copy number
                  </button>
                  <span aria-hidden="true">·</span>
                  <span>{profile.location}</span>
                </div>
              </div>
            </RevealBlock>

            {/* Clean interactive inquiry form */}
            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#0C1328] border border-black/10 dark:border-white/10 p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="py-10 text-center space-y-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#0B3BFA]/12 text-[#082EC4] dark:text-[#60A5FA] flex items-center justify-center mx-auto">
                        <Check className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#0A0F1F] dark:text-[#F4F7FF]">
                        Message sent
                      </h3>
                      <p className="text-sm text-[#475569] dark:text-[#94A3B8] max-w-sm mx-auto">
                        Thank you for reaching out. Your note has been recorded—expect a reply shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-2 inline-flex items-center px-5 py-2.5 rounded-full text-xs font-medium bg-black/5 dark:bg-white/10 text-[#0A0F1F] dark:text-[#F4F7FF] hover:bg-[#0B3BFA] hover:text-white transition-colors cursor-pointer"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-2"
                          >
                            Your name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Karthik R"
                            className="w-full px-4 py-3 rounded-xl bg-[#F4F6FB] dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm text-[#0A0F1F] dark:text-[#F4F7FF] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-2"
                          >
                            Email address
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="w-full px-4 py-3 rounded-xl bg-[#F4F6FB] dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm text-[#0A0F1F] dark:text-[#F4F7FF] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8] mb-2"
                        >
                          Tell me about the opportunity or project
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Internship role, software build, or hackathon collaboration..."
                          className="w-full px-4 py-3 rounded-xl bg-[#F4F6FB] dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm text-[#0A0F1F] dark:text-[#F4F7FF] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#0B3BFA] resize-none"
                        />
                      </div>

                      <MagneticButton
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0B3BFA] text-white text-sm font-medium hover:bg-[#082EC4] transition-colors cursor-pointer"
                      >
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </MagneticButton>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Quiet editorial footer with utility controls */}
      <footer className="border-t border-black/10 dark:border-white/10 bg-[#F4F6FB] dark:bg-[#060A17]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#475569] dark:text-[#94A3B8]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-display font-semibold text-[#0A0F1F] dark:text-[#F4F7FF]">
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{profile.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {profile.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#0A0F1F] dark:hover:text-[#F4F7FF] transition-colors whitespace-nowrap"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              download="Thirukumaran_PS_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#0A0F1F] dark:hover:text-[#F4F7FF] transition-colors whitespace-nowrap"
            >
              <span>Resume</span>
              <Download className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCustomize}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-black/10 dark:border-white/10 text-[#0A0F1F] dark:text-[#F4F7FF] hover:border-[#0B3BFA] hover:text-[#0B3BFA] transition-colors cursor-pointer whitespace-nowrap"
            >
              <PencilLine className="w-3.5 h-3.5" />
              <span>Edit Portfolio</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-black/10 dark:border-white/10 text-[#0A0F1F] dark:text-[#F4F7FF] hover:border-[#0B3BFA] hover:text-[#0B3BFA] transition-colors cursor-pointer shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
