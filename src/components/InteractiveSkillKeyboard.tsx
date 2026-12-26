import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_GROUPS, SKILL_KEYS, type SkillGroup, type SkillKey } from '../data/skillsData';

const GROUP_GLOW: Record<Exclude<SkillGroup, 'All'>, { color: string; glow: string }> = {
  Languages: { color: '#F59E0B', glow: 'rgba(245, 158, 11, 0.32)' },
  Frameworks: { color: '#3B82F6', glow: 'rgba(59, 130, 246, 0.32)' },
  Tools: { color: '#10B981', glow: 'rgba(16, 185, 129, 0.32)' },
  'Core CS': { color: '#E11D48', glow: 'rgba(225, 29, 72, 0.34)' },
};

export function InteractiveSkillKeyboard() {
  const [filter, setFilter] = useState<SkillGroup>('All');
  const [activeKey, setActiveKey] = useState<SkillKey>(SKILL_KEYS[1]);
  const [waveOrigin, setWaveOrigin] = useState<number>(1);
  const [waveTick, setWaveTick] = useState<number>(0);

  const handleKeyPress = (key: SkillKey, idx: number) => {
    setActiveKey(key);
    setWaveOrigin(idx);
    setWaveTick((t) => t + 1);
  };

  const activeTheme = GROUP_GLOW[activeKey.group];

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 py-20 md:py-24 scroll-mt-16 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#FBBF24] mb-2">
              ILLUMINATED SKILL MATRIX
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Press any key to trigger the wave
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skill keys"
            className="flex flex-wrap items-center gap-1 p-1 rounded-full border border-white/10 bg-white/[0.04]"
          >
            {SKILL_GROUPS.map((group) => {
              const active = filter === group;
              const pillColor = group === 'All' ? '#F59E0B' : GROUP_GLOW[group].color;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(group)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#050608] font-bold' : 'text-[#9AA3B5] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillFilterBg"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: pillColor }}
                    />
                  )}
                  <span className="relative z-10">{group}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Backlit anodized keycap matrix with domino wave */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2.5">
          {SKILL_KEYS.map((key, idx) => {
            const matches = filter === 'All' || key.group === filter;
            const selected = activeKey.id === key.id;
            const gc = GROUP_GLOW[key.group];
            const dist = Math.abs(idx - waveOrigin);

            return (
              <motion.button
                key={`${key.id}-${waveTick}`}
                type="button"
                initial={
                  waveTick > 0 && dist > 0 && dist <= 5
                    ? { y: -7 + dist, scale: 1.06 - dist * 0.01 }
                    : false
                }
                animate={{ y: selected ? 2 : 0, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 20,
                  delay: waveTick > 0 ? dist * 0.032 : 0,
                }}
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ y: 3, scale: 0.95 }}
                onClick={() => handleKeyPress(key, idx)}
                style={
                  selected
                    ? {
                        borderColor: gc.color,
                        boxShadow: `0 0 24px ${gc.glow}, inset 0 1px 0 rgba(255,255,255,0.22)`,
                        background: `linear-gradient(180deg, ${gc.color}33 0%, rgba(11,13,20,0.95) 100%)`,
                      }
                    : undefined
                }
                className={`relative text-left rounded-xl p-3 border transition-opacity cursor-pointer select-none flex flex-col justify-between min-h-[82px] ${
                  selected
                    ? 'text-white'
                    : matches
                      ? 'bg-[#0B0D14]/90 border-white/10 text-white/90 hover:border-white/30'
                      : 'bg-[#07080D] border-white/5 text-white/30 opacity-35'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] opacity-65">{key.short}</span>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: gc.color,
                      opacity: selected ? 1 : 0.45,
                    }}
                  />
                </div>
                <span className="font-display text-xs font-bold leading-tight mt-2">
                  {key.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Sleek smoked-glass illuminated readout */}
        <motion.div
          animate={{
            borderColor: `${activeTheme.color}66`,
            boxShadow: `0 0 42px ${activeTheme.glow}`,
          }}
          transition={{ duration: 0.3 }}
          className="mt-6 cinema-glass rounded-2xl p-6 sm:p-7"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeKey.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-4">
                <p
                  className="font-mono text-[10px] font-semibold tracking-wider mb-1.5"
                  style={{ color: activeTheme.color }}
                >
                  {activeKey.group.toUpperCase()}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {activeKey.label}
                </p>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm text-[#B6BFD0] leading-relaxed">
                  {activeKey.context}
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <p className="font-mono text-[10px] text-white/45">APPLIED IN</p>
                <p className="font-mono text-xs text-white font-semibold mt-0.5">
                  {activeKey.usedIn}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
