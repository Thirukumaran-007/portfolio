import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { EDITORIAL_EASE, SafeMediaFrame } from './MotionPrimitives';
import { ProjectVisualPlate } from './ProjectVisualPlate';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

type CaseStudyTab = 'Overview' | 'Process' | 'Outcomes';
const TABS: CaseStudyTab[] = ['Overview', 'Process', 'Outcomes'];

export function ProjectLightbox({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: ProjectLightboxProps) {
  const [activeTab, setActiveTab] = useState<CaseStudyTab>('Overview');

  useEffect(() => {
    setActiveTab('Overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = allProjects.findIndex((p) => p.id === project.id);
        const next = allProjects[(idx + 1) % allProjects.length];
        if (next) onSelectProject(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = allProjects.findIndex((p) => p.id === project.id);
        const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
        if (prev) onSelectProject(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, allProjects, onClose, onSelectProject]);

  const currentIdx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-0 sm:p-6 md:p-10"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full sm:h-auto sm:max-h-[92vh] max-w-[1080px] bg-[#F4F6FB] dark:bg-[#0B1226] text-[#0A0F1F] dark:text-[#F4F7FF] sm:rounded-2xl border border-black/10 dark:border-white/10 overflow-y-auto flex flex-col shadow-2xl"
          >
            {/* Top modal bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F4F6FB]/92 dark:bg-[#0B1226]/92 backdrop-blur-md border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8] tabular-nums truncate">
                <span className="font-mono">{project.index}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 hover:bg-[#0B3BFA] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Hero plate image */}
            <div className="relative w-full aspect-[16/9] max-h-[440px] shrink-0 overflow-hidden bg-[#111A33]">
              {project.image ? (
                <SafeMediaFrame
                  src={project.image}
                  alt={project.imageAlt}
                  title={project.title}
                  className="w-full h-full"
                />
              ) : (
                <ProjectVisualPlate kind={project.visualKind} />
              )}
            </div>

            {/* Editorial case study content */}
            <div className="p-6 sm:p-8 md:p-10 flex-1">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10">
                <div>
                  <h2
                    id="case-study-title"
                    className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0A0F1F] dark:text-[#F4F7FF]"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-2 font-display font-semibold text-lg text-[#475569] dark:text-[#94A3B8]">
                    {project.subtitle}
                  </p>
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target={project.liveUrl.startsWith('#') ? undefined : '_blank'}
                    rel={project.liveUrl.startsWith('#') ? undefined : 'noreferrer'}
                    onClick={() => {
                      if (project.liveUrl?.startsWith('#')) onClose();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B3BFA] text-white text-sm font-medium hover:bg-[#082EC4] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
                  >
                    <span>
                      {project.liveUrl.startsWith('#') ? 'Try in Playground' : 'View Live Study'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>

              {/* Clean metadata row (unboxed) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-b border-black/10 dark:border-white/10 text-sm">
                <div>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] mb-1">Context</p>
                  <p className="font-medium">{project.client}</p>
                </div>
                <div>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] mb-1">Role</p>
                  <p className="font-medium">{project.role}</p>
                </div>
                <div>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] mb-1">Stack</p>
                  <p className="font-medium">{project.stack}</p>
                </div>
                <div>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] mb-1">Year</p>
                  <p className="font-medium tabular-nums">{project.year}</p>
                </div>
              </div>

              {/* Multi-tab case study navigation with shared-element underline */}
              <div
                role="tablist"
                aria-label="Case study sections"
                className="flex items-center gap-8 mt-8 border-b border-black/10 dark:border-white/10"
              >
                {TABS.map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab)}
                      className={`relative pb-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'text-[#0A0F1F] dark:text-[#F4F7FF]'
                          : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0A0F1F] dark:hover:text-[#F4F7FF]'
                      }`}
                    >
                      {tab}
                      {active && (
                        <motion.span
                          layoutId="caseStudyTabUnderline"
                          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0B3BFA]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'Overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    className="py-7 space-y-6 max-w-[68ch]"
                  >
                    <p className="text-base leading-relaxed text-[#0A0F1F]/90 dark:text-[#F4F7FF]/90">
                      {project.summary}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div>
                        <h3 className="font-display text-sm font-semibold mb-2">
                          The Challenge
                        </h3>
                        <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                          {project.challenge}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-semibold mb-2">
                          The Approach
                        </h3>
                        <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                          {project.approach}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'Process' && (
                  <motion.div
                    key="process"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    className="py-7 grid grid-cols-1 md:grid-cols-3 gap-8"
                  >
                    <div className="md:col-span-2 space-y-4">
                      <h3 className="font-display text-sm font-semibold">
                        How it came together
                      </h3>
                      <ol className="space-y-4">
                        {project.processSteps.map((step, i) => (
                          <li
                            key={step}
                            className="flex items-start gap-4 pb-4 border-b border-black/10 dark:border-white/10 last:border-b-0"
                          >
                            <span className="font-mono text-xs text-[#082EC4] dark:text-[#60A5FA] tabular-nums pt-0.5">
                              0{i + 1}.
                            </span>
                            <span className="text-sm leading-relaxed text-[#0A0F1F]/90 dark:text-[#F4F7FF]/90">
                              {step}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold mb-3">
                        Deliverables
                      </h3>
                      <ul className="space-y-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                        {project.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'Outcomes' && (
                  <motion.div
                    key="outcomes"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                    className="py-8 grid grid-cols-1 sm:grid-cols-3 gap-8"
                  >
                    {project.outcomes.map((outcome) => (
                      <div key={outcome.label} className="pt-2">
                        <p className="font-display text-4xl font-semibold tabular-nums tracking-tight text-[#082EC4] dark:text-[#60A5FA]">
                          {outcome.value}
                        </p>
                        <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                          {outcome.label}
                        </p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom next / previous sliding navigation */}
            <div className="px-6 sm:px-8 py-5 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-4">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="group inline-flex items-center gap-3 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3BFA] rounded-sm"
                >
                  <ArrowLeft className="w-4 h-4 text-[#475569] dark:text-[#94A3B8] group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">Previous</p>
                    <p className="text-sm font-medium group-hover:text-[#0B3BFA] transition-colors">
                      {prevProject.title}
                    </p>
                  </div>
                </button>
              ) : (
                <span />
              )}

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group inline-flex items-center gap-3 text-right cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3BFA] rounded-sm"
                >
                  <div>
                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">Next</p>
                    <p className="text-sm font-medium group-hover:text-[#0B3BFA] transition-colors">
                      {nextProject.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#475569] dark:text-[#94A3B8] group-hover:translate-x-1 transition-transform" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
