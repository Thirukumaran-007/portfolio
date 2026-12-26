import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, RotateCcw, X } from 'lucide-react';
import type { PortfolioProfile, ProjectCategory, ProjectItem } from '../types/portfolio';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface CustomizeDrawerProps {
  open: boolean;
  profile: PortfolioProfile;
  onClose: () => void;
  onSaveProfile: (updated: Partial<PortfolioProfile>) => void;
  onAddProject: (project: ProjectItem) => void;
  onResetAll: () => void;
}

const ADD_CATEGORIES: Exclude<ProjectCategory, 'All Work'>[] = [
  'Mobile & IoT',
  'Full-Stack & DB',
  'Systems & DSA',
];

export function CustomizeDrawer({
  open,
  profile,
  onClose,
  onSaveProfile,
  onAddProject,
  onResetAll,
}: CustomizeDrawerProps) {
  const [tab, setTab] = useState<'profile' | 'project'>('profile');
  const [name, setName] = useState(profile.name);
  const [roleLabel, setRoleLabel] = useState(profile.roleLabel);
  const [location, setLocation] = useState(profile.location);
  const [email, setEmail] = useState(profile.email);
  const [heroHeadline, setHeroHeadline] = useState(profile.heroHeadline);
  const [heroLead, setHeroLead] = useState(profile.heroLead);

  const [projTitle, setProjTitle] = useState('');
  const [projSubtitle, setProjSubtitle] = useState('');
  const [projCategory, setProjCategory] =
    useState<Exclude<ProjectCategory, 'All Work'>>('Full-Stack & DB');
  const [projClient, setProjClient] = useState('');
  const [projSummary, setProjSummary] = useState('');

  useEffect(() => {
    setName(profile.name);
    setRoleLabel(profile.roleLabel);
    setLocation(profile.location);
    setEmail(profile.email);
    setHeroHeadline(profile.heroHeadline);
    setHeroLead(profile.heroLead);
  }, [profile, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      name: name.trim() || profile.name,
      roleLabel: roleLabel.trim() || profile.roleLabel,
      location: location.trim() || profile.location,
      email: email.trim() || profile.email,
      heroHeadline: heroHeadline.trim() || profile.heroHeadline,
      heroLead: heroLead.trim() || profile.heroLead,
    });
    onClose();
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) return;
    const id = `custom-${Date.now()}`;
    onAddProject({
      id,
      index: '05',
      title: projTitle.trim(),
      subtitle: projSubtitle.trim() || 'Software engineering & interactive build',
      category: projCategory,
      year: String(new Date().getFullYear()),
      role: 'Developer',
      client: projClient.trim() || 'Personal Project',
      duration: 'Academic Term',
      stack: projCategory,
      visualKind: 'motion-lab',
      isGenerativeArt: true,
      imageAlt: projTitle.trim(),
      featuredSpan: 'standard',
      summary:
        projSummary.trim() ||
        'An engineering project focused on clean architecture, reliability, and intuitive user experience.',
      challenge:
        'Solving a practical technical problem with predictable performance and maintainable structure.',
      approach:
        'Built iteratively using modular components, structured data modeling, and responsive interactions.',
      processSteps: [
        'Requirements breakdown and architecture design',
        'Core implementation and edge-case testing',
        'Polish, optimization, and demo presentation',
      ],
      deliverables: ['Working Application', 'Source Code'],
      outcomes: [
        { label: 'Category', value: projCategory },
        { label: 'Status', value: 'Completed' },
        { label: 'Year', value: String(new Date().getFullYear()) },
      ],
    });
    setProjTitle('');
    setProjSubtitle('');
    setProjClient('');
    setProjSummary('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Edit portfolio details"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#F4F6FB] dark:bg-[#0B1226] text-[#0A0F1F] dark:text-[#F4F7FF] border-l border-black/10 dark:border-white/10 flex flex-col shadow-2xl"
          >
            <div className="px-6 py-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Edit Portfolio</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-6 pt-4 border-b border-black/10 dark:border-white/10 flex items-center gap-6">
              {(['profile', 'project'] as const).map((key) => {
                const active = tab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`relative pb-3 text-sm font-medium cursor-pointer transition-colors ${
                      active
                        ? 'text-[#0A0F1F] dark:text-[#F4F7FF]'
                        : 'text-[#475569] dark:text-[#94A3B8]'
                    }`}
                  >
                    {key === 'profile' ? 'Profile Details' : 'Add Project'}
                    {active && (
                      <motion.span
                        layoutId="editorTabLine"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0B3BFA]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {tab === 'profile' ? (
                <form id="profile-edit-form" onSubmit={handleProfileSave} className="space-y-4">
                  <div>
                    <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Display name
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Role headline
                    </label>
                    <input
                      value={roleLabel}
                      onChange={(e) => setRoleLabel(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                        Location
                      </label>
                      <input
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Hero headline
                    </label>
                    <textarea
                      rows={2}
                      value={heroHeadline}
                      onChange={(e) => setHeroHeadline(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA] resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Intro statement
                    </label>
                    <textarea
                      rows={3}
                      value={heroLead}
                      onChange={(e) => setHeroLead(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA] resize-none"
                    />
                  </div>
                </form>
              ) : (
                <form id="project-add-form" onSubmit={handleAddProject} className="space-y-4">
                  <div>
                    <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Project title
                    </label>
                    <input
                      required
                      placeholder="e.g. Luma Sound Festival"
                      value={projTitle}
                      onChange={(e) => setProjTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Short subtitle
                    </label>
                    <input
                      placeholder="One-line project description"
                      value={projSubtitle}
                      onChange={(e) => setProjSubtitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                        Category
                      </label>
                      <select
                        value={projCategory}
                        onChange={(e) =>
                          setProjCategory(e.target.value as Exclude<ProjectCategory, 'All Work'>)
                        }
                        className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                      >
                        {ADD_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                        Client
                      </label>
                      <input
                        placeholder="Client or Personal"
                        value={projClient}
                        onChange={(e) => setProjClient(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#475569] dark:text-[#94A3B8] mb-1.5">
                      Summary
                    </label>
                    <textarea
                      rows={3}
                      placeholder="What made this project special?"
                      value={projSummary}
                      onChange={(e) => setProjSummary(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#121C38] border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3BFA] resize-none"
                    />
                  </div>
                </form>
              )}
            </div>

            <div className="px-6 py-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onResetAll}
                className="inline-flex items-center gap-1.5 text-xs text-[#475569] dark:text-[#94A3B8] hover:text-[#0B3BFA] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset defaults</span>
              </button>

              {tab === 'profile' ? (
                <button
                  type="submit"
                  form="profile-edit-form"
                  className="px-5 py-2.5 rounded-full bg-[#0B3BFA] text-white text-xs font-medium hover:bg-[#082EC4] transition-colors cursor-pointer"
                >
                  Save Changes
                </button>
              ) : (
                <button
                  type="submit"
                  form="project-add-form"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0B3BFA] text-white text-xs font-medium hover:bg-[#082EC4] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
