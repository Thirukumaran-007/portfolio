import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import type { CraftItem } from '../types/portfolio';
import { EDITORIAL_EASE, RevealBlock } from './MotionPrimitives';
import { ProjectVisualPlate } from './ProjectVisualPlate';

interface CraftSectionProps {
  crafts: CraftItem[];
}

export function CraftSection({ crafts }: CraftSectionProps) {
  const [openId, setOpenId] = useState<string>(crafts[0]?.id ?? '');
  const [hoveredCraft, setHoveredCraft] = useState<CraftItem>(crafts[0]);

  const activePreview =
    hoveredCraft ?? crafts.find((c) => c.id === openId) ?? crafts[0];

  return (
    <section
      id="craft"
      className="border-t border-black/10 dark:border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 md:py-28">
        <RevealBlock className="mb-12 md:mb-16 max-w-2xl">
          <p className="text-sm font-medium text-[#082EC4] dark:text-[#60A5FA] mb-3">
            02. Technical Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#0A0F1F] dark:text-[#F4F7FF]">
            Languages, tools, and engineering foundations
          </h2>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Interactive expanding accordion index */}
          <div className="lg:col-span-7 border-t border-black/10 dark:border-white/10">
            {crafts.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredCraft(item)}
                  className="border-b border-black/10 dark:border-white/10"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full py-7 flex items-start justify-between gap-6 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3BFA] rounded-sm"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-[#082EC4] dark:text-[#60A5FA] tabular-nums shrink-0">
                        {item.number}
                      </span>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0A0F1F] dark:text-[#F4F7FF] group-hover:text-[#0B3BFA] dark:group-hover:text-[#60A5FA] transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#475569] dark:text-[#94A3B8]">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <span className="mt-1 inline-flex items-center justify-center w-8 h-8 rounded-full border border-black/15 dark:border-white/15 text-[#0A0F1F] dark:text-[#F4F7FF] group-hover:border-[#0B3BFA] group-hover:text-[#0B3BFA] transition-colors shrink-0">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pl-10 sm:pl-12 pb-7 space-y-5 max-w-[60ch]">
                          <p className="text-sm leading-relaxed text-[#0A0F1F]/85 dark:text-[#F4F7FF]/85">
                            {item.details}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                            <span className="text-[#0A0F1F] dark:text-[#F4F7FF] font-medium">
                              {item.metaLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.tools.join(' · ')}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky cross-fading visual plate on desktop */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#0C1328]">
              <AnimatePresence mode="wait">
                {activePreview && (
                  <motion.div
                    key={activePreview.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="w-full h-full relative"
                  >
                    <ProjectVisualPlate kind={activePreview.visualKind} compact />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white text-xs pointer-events-none">
                      <span className="font-medium">{activePreview.title}</span>
                      <span className="font-mono text-white/75 tabular-nums">
                        {activePreview.metaLabel}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
