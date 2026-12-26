import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { ProjectVisualPlate } from './ProjectVisualPlate';

interface HeroProjectDeckProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onCursorChange: (label: string | null) => void;
}

export function HeroProjectDeck({
  projects,
  onSelectProject,
  onCursorChange,
}: HeroProjectDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = projects.length;
  const activeProject = projects[activeIndex] ?? projects[0];

  useEffect(() => {
    if (paused || count <= 1) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  if (!activeProject) return null;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  return (
    <div
      className="relative flex flex-col h-full justify-between"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Layered background depth cards */}
      <div className="relative flex-1 min-h-[370px] sm:min-h-[420px]">
        <motion.div
          aria-hidden="true"
          animate={{ rotate: -2.5 }}
          className="hidden sm:block absolute inset-x-4 top-3 bottom-1 rounded-2xl bg-[#060A17]/35 border border-white/15 scale-[0.97]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 1.8 }}
          className="hidden sm:block absolute inset-x-2 top-1.5 bottom-0 rounded-2xl bg-[#060A17]/55 border border-white/20 scale-[0.985]"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
            onMouseEnter={() => onCursorChange('Open')}
            onMouseLeave={() => onCursorChange(null)}
            className="relative h-full rounded-2xl overflow-hidden bg-[#060A17] border border-white/25 shadow-2xl flex flex-col"
          >
            {/* Interactive project preview frame */}
            <div className="relative flex-1 min-h-[240px]">
              <ProjectVisualPlate kind={activeProject.visualKind} compact />
            </div>

            {/* Clean caption strip below interactive visual */}
            <div className="p-5 bg-white text-[#0A0F1F] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] text-[#475569] tabular-nums mb-1">
                  <span className="font-mono font-semibold text-[#0B3BFA]">
                    {activeProject.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.year}</span>
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#0A0F1F] truncate">
                  {activeProject.title}
                </h2>
                <p className="text-xs text-[#475569] truncate mt-0.5">
                  {activeProject.stack}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                aria-label={`View details for ${activeProject.title}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0B3BFA] text-white hover:bg-[#F59E0B] hover:text-[#060A17] transition-colors shrink-0 cursor-pointer"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Tactile deck switcher controls */}
      <div className="mt-4 flex items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-2" role="tablist" aria-label="Featured project slides">
          {projects.map((p, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${p.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`relative h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? 'w-9 bg-[#F59E0B]'
                    : 'w-2.5 bg-white/35 hover:bg-white/75'
                }`}
              />
            );
          })}
          <span className="ml-2 font-mono text-[11px] tabular-nums text-white/80">
            {activeProject.index} / {String(count).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project slide"
            className="w-8 h-8 rounded-full border border-white/30 inline-flex items-center justify-center text-white hover:bg-white hover:text-[#0B3BFA] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next project slide"
            className="w-8 h-8 rounded-full border border-white/30 inline-flex items-center justify-center text-white hover:bg-white hover:text-[#0B3BFA] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
