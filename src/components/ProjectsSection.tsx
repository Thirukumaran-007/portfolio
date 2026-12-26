import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { PROJECT_CATEGORIES } from '../data/defaultPortfolio';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import { ProjectVisualPlate } from './ProjectVisualPlate';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onCursorChange: (label: string | null) => void;
}

export function ProjectsSection({
  projects,
  onSelectProject,
  onCursorChange,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');
  const [hoveredIndexProject, setHoveredIndexProject] = useState<ProjectItem | null>(null);

  const previewX = useMotionValue(0);
  const previewY = useMotionValue(0);
  const smoothPreviewX = useSpring(previewX, { stiffness: 220, damping: 28 });
  const smoothPreviewY = useSpring(previewY, { stiffness: 220, damping: 28 });

  const filtered =
    activeCategory === 'All Work'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleIndexMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    previewX.set(e.clientX - rect.left + 28);
    previewY.set(e.clientY - rect.top - 90);
  };

  return (
    <section
      id="work"
      className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 md:py-28 scroll-mt-16"
    >
      <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
        <div>
          <p className="text-sm font-medium text-[#082EC4] dark:text-[#60A5FA] mb-3">
            01. Featured Projects
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#0A0F1F] dark:text-[#F4F7FF]">
            Things I actually built
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#94A3B8] max-w-[54ch]">
            Every project card includes a live interactive preview you can click and test right here—or open the full walkthrough for design and technical details.
          </p>
        </div>

        {/* Interactive Filter Controls & View Mode Switch */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E7ECF8] dark:bg-[#111A33]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3BFA] ${
                    active
                      ? 'text-[#0A0F1F] dark:text-[#060A17]'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0A0F1F] dark:hover:text-[#F4F7FF]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFilterBg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-white dark:bg-[#F4F7FF] rounded-lg shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-xl bg-[#E7ECF8] dark:bg-[#111A33]"
            aria-label="Switch project view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Showcase view"
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-[#F4F7FF] text-[#0A0F1F] dark:text-[#060A17] shadow-sm'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0A0F1F] dark:hover:text-[#F4F7FF]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('index')}
              aria-label="Index list view"
              aria-pressed={viewMode === 'index'}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'index'
                  ? 'bg-white dark:bg-[#F4F7FF] text-[#0A0F1F] dark:text-[#060A17] shadow-sm'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0A0F1F] dark:hover:text-[#F4F7FF]'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </RevealBlock>

      <AnimatePresence mode="wait">
        {viewMode === 'grid' ? (
          <motion.div
            key={`showcase-${activeCategory}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="space-y-8 md:space-y-12"
          >
            {filtered.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group rounded-2xl bg-[#FFFFFF] dark:bg-[#0C1328] border border-black/10 dark:border-white/10 hover:border-[#0B3BFA]/45 transition-colors duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  {/* Interactive visual demo side */}
                  <div
                    className={`lg:col-span-7 min-h-[300px] sm:min-h-[360px] ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ProjectVisualPlate kind={project.visualKind} />
                  </div>

                  {/* Project narrative & outcomes side */}
                  <div
                    className={`lg:col-span-5 p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-8 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8] mb-4 tabular-nums">
                        <span className="font-mono text-[#082EC4] dark:text-[#60A5FA] font-medium">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0F1F] dark:text-[#F4F7FF] leading-tight">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                        {project.summary}
                      </p>

                      {/* Key highlight bullets */}
                      <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[#0A0F1F]/85 dark:text-[#F4F7FF]/85">
                        {project.processSteps.slice(0, 2).map((step) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0B3BFA] shrink-0"
                            />
                            <span className="leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-5">
                      {/* Clean 3-stat strip */}
                      <div className="grid grid-cols-3 gap-4 pt-5 border-t border-black/10 dark:border-white/10">
                        {project.outcomes.map((o) => (
                          <div key={o.label}>
                            <p className="font-display text-base sm:text-lg font-semibold text-[#0A0F1F] dark:text-[#F4F7FF] tabular-nums">
                              {o.value}
                            </p>
                            <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                              {o.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                          {project.stack}
                        </span>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          onMouseEnter={() => onCursorChange('Read')}
                          onMouseLeave={() => onCursorChange(null)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0F1F] dark:bg-[#F4F7FF] text-white dark:text-[#060A17] hover:bg-[#0B3BFA] dark:hover:bg-[#0B3BFA] dark:hover:text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>View Breakdown</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key={`index-${activeCategory}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onPointerMove={handleIndexMove}
            onPointerLeave={() => {
              setHoveredIndexProject(null);
              onCursorChange(null);
            }}
            className="relative border-t border-black/10 dark:border-white/10"
          >
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                onMouseEnter={() => {
                  setHoveredIndexProject(project);
                  onCursorChange('Open');
                }}
                onMouseLeave={() => {
                  setHoveredIndexProject(null);
                  onCursorChange(null);
                }}
                className="group w-full text-left py-7 border-b border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:px-2 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3BFA]"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8] tabular-nums w-6 shrink-0">
                    {project.index}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#0A0F1F] dark:text-[#F4F7FF] group-hover:text-[#0B3BFA] dark:group-hover:text-[#60A5FA] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 pl-11 sm:pl-0 text-xs text-[#475569] dark:text-[#94A3B8] shrink-0">
                  <span>{project.stack}</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#0A0F1F] dark:text-[#F4F7FF] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#0B3BFA]" />
                </div>
              </button>
            ))}

            {/* Floating desktop preview card following cursor */}
            <AnimatePresence>
              {hoveredIndexProject && (
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  style={{
                    x: smoothPreviewX,
                    y: smoothPreviewY,
                  }}
                  className="hidden lg:block pointer-events-none absolute top-0 left-0 z-20 w-[280px] h-[190px] rounded-xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/15 bg-[#0C1328]"
                >
                  <ProjectVisualPlate kind={hoveredIndexProject.visualKind} compact />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
