import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Plus,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import type { ProjectVisualKind } from '../types/portfolio';
import { GenerativeCardArt } from './GenerativeCardArt';

interface ProjectVisualPlateProps {
  kind?: ProjectVisualKind;
  compact?: boolean;
  className?: string;
}

const ALERT_STATES = [
  {
    id: 'normal',
    label: 'Normal',
    reading: '28°C · 62% RH',
    detail: 'All sensor readings steady',
    color: 'text-emerald-400',
    ringColor: 'border-emerald-400/35',
    barColor: 'bg-emerald-400/75',
    dotColor: 'bg-emerald-400',
    bars: [28, 36, 32, 40, 38, 42, 34, 30, 36, 40, 33, 38],
  },
  {
    id: 'watch',
    label: 'Rain Watch',
    reading: '24°C · 86% RH',
    detail: 'Elevated rainfall threshold',
    color: 'text-amber-400',
    ringColor: 'border-amber-400/45',
    barColor: 'bg-amber-400/80',
    dotColor: 'bg-amber-400',
    bars: [44, 52, 60, 56, 68, 62, 58, 70, 64, 54, 62, 58],
  },
  {
    id: 'alert',
    label: 'Risk Alert',
    reading: '22°C · 96% RH',
    detail: 'Emergency logging triggered',
    color: 'text-[#60A5FA]',
    ringColor: 'border-[#0B3BFA]/55',
    barColor: 'bg-[#0B3BFA]',
    dotColor: 'bg-[#0B3BFA]',
    bars: [64, 82, 74, 94, 88, 96, 80, 92, 98, 84, 78, 90],
  },
] as const;

const TIMETABLE_ROWS = [
  { day: 'Mon', slots: ['DSA', 'JAVA', 'DBMS', 'LAB'] },
  { day: 'Tue', slots: ['OS', 'DBMS', 'IT204', 'DSA'] },
  { day: 'Wed', slots: ['JAVA', 'LAB', 'OS', 'PROJ'] },
  { day: 'Thu', slots: ['DBMS', 'DSA', 'JAVA', 'IT204'] },
];

const ATTENDANCE_ROWS = [
  { subject: 'Data Structures & Algo', pct: 94 },
  { subject: 'Database Management', pct: 91 },
  { subject: 'Java Programming', pct: 96 },
  { subject: 'Operating Systems', pct: 89 },
];

const DEFAULT_HISTORY = ['Original', 'Crop', 'Brightness', 'Export'];
const NEXT_EDITS = ['Contrast', 'Sharpen', 'Resize', 'Filter'];

export function ProjectVisualPlate({
  kind = 'aegis',
  compact = false,
  className = '',
}: ProjectVisualPlateProps) {
  // State for Aegis interactive alert preview
  const [alertIdx, setAlertIdx] = useState(2);
  // State for Automated Management Systems view toggle
  const [mgmtTab, setMgmtTab] = useState<'timetable' | 'attendance'>('timetable');
  const [verified, setVerified] = useState(true);
  // State for Image History Viewer Engine real interactive Doubly Linked List
  const [nodes, setNodes] = useState<string[]>(DEFAULT_HISTORY);
  const [pointer, setPointer] = useState(2);

  if (kind === 'motion-lab') {
    return <GenerativeCardArt className={className} />;
  }

  if (kind === 'aegis') {
    const current = ALERT_STATES[alertIdx];
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#0A0C12] via-[#101219] to-[#0B1F5C] flex flex-col justify-between p-5 sm:p-7 select-none ${className}`}
      >
        {/* Subtle coordinate grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(244,244,245,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,244,245,0.12) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Animated concentric IoT wave rings */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          {[0, 1, 2].map((ring) => (
            <motion.div
              key={`${current.id}-${ring}`}
              className={`absolute rounded-full border ${current.ringColor}`}
              style={{
                width: `${(compact ? 84 : 112) + ring * (compact ? 68 : 92)}px`,
                height: `${(compact ? 84 : 112) + ring * (compact ? 68 : 92)}px`,
              }}
              animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.56, 0.22] }}
              transition={{
                duration: current.id === 'alert' ? 2.4 : 3.6,
                delay: ring * 0.55,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
          <div className={`w-3 h-3 rounded-full ${current.dotColor} shadow-lg`} />
        </div>

        {/* Top controls — clearly labeled as interactive preview */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono text-white/70">
            Interactive Preview · IoT Feed
          </span>
          {!compact && (
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/50 border border-white/10">
              {ALERT_STATES.map((st, i) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAlertIdx(i);
                  }}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    alertIdx === i
                      ? 'bg-white text-[#060A17]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Center reading */}
        <div className="relative z-10 my-auto text-center py-4 pointer-events-none">
          <p className={`text-xs font-mono font-medium ${current.color}`}>
            {current.label}
          </p>
          <p className="mt-1 font-display text-xl sm:text-2xl font-semibold text-white tabular-nums tracking-tight">
            {current.reading}
          </p>
          {!compact && (
            <p className="mt-1 text-xs text-white/65">{current.detail}</p>
          )}
        </div>

        {/* Animated sensor waveform bars */}
        <div className="relative z-10 flex items-end justify-between gap-1.5 h-12 sm:h-14">
          {current.bars.map((height, i) => (
            <motion.span
              key={`${current.id}-${i}`}
              className={`flex-1 rounded-t-sm ${
                i === 5 || i === 8 ? current.barColor : 'bg-white/25'
              }`}
              initial={{ height: '24%' }}
              animate={{ height: `${height}%` }}
              transition={{ duration: 0.45, delay: i * 0.025 }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'management') {
    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#080E20] via-[#101933] to-[#0F1D48] p-5 sm:p-7 flex flex-col justify-between select-none ${className}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono text-white/65">
            Interactive Preview · Java + MySQL
          </span>

          {!compact && (
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/50 border border-white/10">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMgmtTab('timetable');
                }}
                className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                  mgmtTab === 'timetable'
                    ? 'bg-white text-[#060A17]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                Timetable
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMgmtTab('attendance');
                }}
                className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer ${
                  mgmtTab === 'attendance'
                    ? 'bg-white text-[#060A17]'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                Attendance
              </button>
            </div>
          )}
        </div>

        <div className="my-auto py-4">
          {mgmtTab === 'timetable' ? (
            <div className="space-y-2">
              {TIMETABLE_ROWS.map((row, rIdx) => (
                <div key={row.day} className="grid grid-cols-5 gap-1.5 sm:gap-2 items-center">
                  <span className="font-mono text-[10px] text-white/45">{row.day}</span>
                  {row.slots.map((slot, cIdx) => {
                    const highlight = verified && ((rIdx + cIdx) % 3 === 0);
                    return (
                      <motion.div
                        key={`${row.day}-${slot}-${cIdx}`}
                        animate={{ opacity: verified ? 1 : 0.65 }}
                        className={`rounded-md ${
                          compact ? 'py-1.5 text-[9px]' : 'py-2 text-[10px] sm:text-xs'
                        } font-mono text-center border transition-colors ${
                          highlight
                            ? 'bg-[#0B3BFA]/20 border-[#0B3BFA]/60 text-white'
                            : 'bg-white/[0.04] border-white/10 text-white/70'
                        }`}
                      >
                        {slot}
                      </motion.div>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3.5">
              {ATTENDANCE_ROWS.map((item) => (
                <div key={item.subject} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-white/85">
                    <span>{item.subject}</span>
                    <span className="font-mono tabular-nums text-[#60A5FA]">
                      {item.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.pct}%` }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-[#0B3BFA]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-mono">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{verified ? '0 Slot Collisions' : 'Checking...'}</span>
          </span>

          {!compact && mgmtTab === 'timetable' && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setVerified(false);
                window.setTimeout(() => setVerified(true), 380);
              }}
              className="px-2.5 py-1 rounded-md bg-white/10 text-white/85 hover:bg-[#0B3BFA] hover:text-white transition-colors cursor-pointer font-mono text-[10px]"
            >
              Re-check Schema
            </button>
          )}
        </div>
      </div>
    );
  }

  // Real interactive Doubly Linked List & Undo/Redo Stack engine
  const handlePushEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextLabel = NEXT_EDITS[(nodes.length - 4) % NEXT_EDITS.length];
    const trimmed = nodes.slice(0, pointer + 1);
    const updated = trimmed.length >= 5 ? [...trimmed.slice(1), nextLabel] : [...trimmed, nextLabel];
    setNodes(updated);
    setPointer(updated.length - 1);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#070C1D] via-[#0D152C] to-[#0E1D52] p-5 sm:p-7 flex flex-col justify-between select-none ${className}`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-white/65">
        <span>Interactive Preview · Doubly Linked List</span>
        <span className="text-[#60A5FA]">O(1) Undo / Redo</span>
      </div>

      <div className="my-auto flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 py-4">
        {nodes.map((node, i) => {
          const isCurrent = i === pointer;
          const isFuture = i > pointer;
          return (
            <div key={`${node}-${i}`} className="flex items-center gap-1.5">
              <motion.button
                type="button"
                layout
                aria-label={`Jump to node ${node}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setPointer(i);
                }}
                whileTap={{ scale: 0.94 }}
                className={`rounded-lg border px-2.5 sm:px-3 ${
                  compact ? 'py-2 text-[9px]' : 'py-2.5 text-[10px] sm:text-xs'
                } font-mono transition-colors cursor-pointer whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[#0B3BFA] border-[#0B3BFA] text-white shadow-[0_0_22px_rgba(59,130,246,0.4)]'
                    : isFuture
                      ? 'bg-white/[0.02] border-dashed border-white/20 text-white/40 hover:text-white/75'
                      : 'bg-white/[0.06] border-white/15 text-white/80 hover:border-white/40'
                }`}
              >
                {node}
              </motion.button>
              {i < nodes.length - 1 && (
                <span className="flex flex-col text-white/35 shrink-0" aria-hidden="true">
                  <ArrowRight className="w-3 h-3" />
                  <ArrowLeft className="w-3 h-3 -mt-1" />
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-mono text-white/60 tabular-nums">
          current → node[{pointer}] ({nodes[pointer]})
        </span>

        {!compact && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={pointer === 0}
              onClick={(e) => {
                e.stopPropagation();
                setPointer((n) => Math.max(0, n - 1));
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 text-white/85 hover:bg-[#0B3BFA] hover:text-white disabled:opacity-35 transition-colors cursor-pointer text-[10px] font-mono"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Undo</span>
            </button>
            <button
              type="button"
              disabled={pointer === nodes.length - 1}
              onClick={(e) => {
                e.stopPropagation();
                setPointer((n) => Math.min(nodes.length - 1, n + 1));
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 text-white/85 hover:bg-[#0B3BFA] hover:text-white disabled:opacity-35 transition-colors cursor-pointer text-[10px] font-mono"
            >
              <RotateCw className="w-3 h-3" />
              <span>Redo</span>
            </button>
            <button
              type="button"
              onClick={handlePushEdit}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white text-[#060A17] hover:bg-[#0B3BFA] hover:text-white transition-colors cursor-pointer text-[10px] font-mono font-medium"
            >
              <Plus className="w-3 h-3" />
              <span>Push</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
