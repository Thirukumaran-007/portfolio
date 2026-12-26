import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Plus,
  RotateCcw,
  RotateCw,
  Wand2,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface InteractiveProjectConsoleProps {
  projects: ProjectItem[];
}

/* ---------- 01. AEGIS INTERACTIVE IoT SIMULATOR ---------- */
interface AlertLogEntry {
  time: string;
  temp: number;
  humidity: number;
  status: 'Steady' | 'Rain Watch' | 'Risk Alert';
}

function AegisLiveLab() {
  const [temp, setTemp] = useState(24);
  const [humidity, setHumidity] = useState(88);
  const [history, setHistory] = useState<number[]>([52, 58, 64, 71, 79, 84, 88]);
  const [logs, setLogs] = useState<AlertLogEntry[]>([
    { time: '10:42:10', temp: 25, humidity: 82, status: 'Rain Watch' },
    { time: '10:40:05', temp: 28, humidity: 62, status: 'Steady' },
  ]);

  const status: 'Steady' | 'Rain Watch' | 'Risk Alert' =
    humidity >= 85 || temp <= 21 || temp >= 39
      ? 'Risk Alert'
      : humidity >= 68 || temp <= 24 || temp >= 35
        ? 'Rain Watch'
        : 'Steady';

  const statusStyle =
    status === 'Risk Alert'
      ? 'bg-red-600 text-white'
      : status === 'Rain Watch'
        ? 'bg-amber-500 text-[#141413]'
        : 'bg-emerald-600 text-white';

  const handleLog = () => {
    const now = new Date();
    const stamp = now.toTimeString().slice(0, 8);
    setHistory((prev) => [...prev.slice(-11), humidity]);
    setLogs((prev) => [{ time: stamp, temp, humidity, status }, ...prev.slice(0, 3)]);
  };

  // Build crisp SVG polyline points for sensor trace
  const svgPoints = useMemo(() => {
    const w = 360;
    const h = 84;
    const maxIdx = Math.max(1, history.length - 1);
    return history
      .map((val, i) => {
        const x = (i / maxIdx) * w;
        const y = h - ((val - 20) / 80) * (h - 14) - 7;
        return `${x.toFixed(1)},${Math.max(4, Math.min(h - 4, y)).toFixed(1)}`;
      })
      .join(' ');
  }, [history]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono text-[#FBBF24]">
            Live Sensor Threshold Simulator
          </p>
          <p className="text-xs text-[#9AA3B5] mt-0.5">
            Drag sliders to test alert triggers and log readings
          </p>
        </div>
        <span className={`px-3 py-1 rounded-md font-mono text-xs font-semibold ${statusStyle}`}>
          {status}
        </span>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block rounded-xl bg-white/[0.04] border border-white/10 p-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-mono text-[#9AA3B5]">Temperature</span>
            <span className="font-mono font-semibold tabular-nums text-white">
              {temp}°C
            </span>
          </div>
          <input
            type="range"
            min={16}
            max={44}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="w-full accent-[#F59E0B] cursor-pointer"
          />
        </label>

        <label className="block rounded-xl bg-white/[0.04] border border-white/10 p-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-mono text-[#9AA3B5]">Humidity</span>
            <span className="font-mono font-semibold tabular-nums text-white">
              {humidity}% RH
            </span>
          </div>
          <input
            type="range"
            min={30}
            max={100}
            value={humidity}
            onChange={(e) => {
              const v = Number(e.target.value);
              setHumidity(v);
              setHistory((prev) => [...prev.slice(-11), v]);
            }}
            className="w-full accent-[#F59E0B] cursor-pointer"
          />
        </label>
      </div>

      {/* SVG Sensor Trace */}
      <div className="rounded-xl bg-[#05060A] border border-white/10 p-4 text-[#F8FAFC]">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#9AA3B5] mb-2">
          <span>Humidity Stream (% RH)</span>
          <span className="tabular-nums">Samples: {history.length}</span>
        </div>
        <svg viewBox="0 0 360 84" className="w-full h-20 overflow-visible">
          <line x1="0" y1="21" x2="360" y2="21" stroke="rgba(255,255,255,0.09)" strokeDasharray="4 4" />
          <line x1="0" y1="49" x2="360" y2="49" stroke="rgba(255,255,255,0.09)" strokeDasharray="4 4" />
          <motion.polyline
            fill="none"
            stroke={status === 'Risk Alert' ? '#FB7185' : status === 'Rain Watch' ? '#F59E0B' : '#34D399'}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            points={svgPoints}
            transition={{ duration: 0.2 }}
          />
        </svg>
      </div>

      {/* Emergency Log & Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] font-mono text-[#9AA3B5]">
          Recent Emergency Data Log
        </span>
        <button
          type="button"
          onClick={handleLog}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F59E0B] text-[#050608] text-xs font-mono font-bold hover:bg-[#FBBF24] transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Log Reading</span>
        </button>
      </div>

      <div className="rounded-xl border border-white/10 overflow-hidden divide-y divide-white/10 text-xs font-mono">
        {logs.map((entry, idx) => (
          <div
            key={`${entry.time}-${idx}`}
            className="px-4 py-2.5 bg-white/[0.03] flex items-center justify-between gap-3 tabular-nums"
          >
            <span className="text-[#9AA3B5]">{entry.time}</span>
            <span className="text-white">
              {entry.temp}°C · {entry.humidity}%
            </span>
            <span
              className={
                entry.status === 'Risk Alert'
                  ? 'text-rose-400 font-semibold'
                  : entry.status === 'Rain Watch'
                    ? 'text-amber-400 font-semibold'
                    : 'text-emerald-400 font-semibold'
              }
            >
              {entry.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- 02. AUTOMATED MANAGEMENT SYSTEMS LAB ---------- */
const INITIAL_SCHEDULE = [
  ['DSA', 'JAVA', 'DBMS', 'LAB'],
  ['OS', 'DBMS', 'IT204', 'DSA'],
  ['JAVA', 'LAB', 'OS', 'PROJ'],
  ['DBMS', 'DSA', 'JAVA', 'IT204'],
];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu'];

const INITIAL_ATTENDANCE = [
  { id: 'dsa', subject: 'Data Structures & Algo', present: 18, total: 20 },
  { id: 'dbms', subject: 'Database Management', present: 17, total: 20 },
  { id: 'java', subject: 'Java Programming', present: 19, total: 20 },
  { id: 'os', subject: 'Operating Systems', present: 16, total: 20 },
];

function ManagementLiveLab() {
  const [tab, setTab] = useState<'timetable' | 'attendance'>('timetable');
  const [grid, setGrid] = useState<string[][]>(INITIAL_SCHEDULE);
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [attendance, setAttendance] = useState(INITIAL_ATTENDANCE);

  // Detect duplicate subjects in the same day row
  const collisionSet = useMemo(() => {
    const dupes = new Set<string>();
    grid.forEach((row, r) => {
      const seen = new Map<string, number[]>();
      row.forEach((subj, c) => {
        const list = seen.get(subj) ?? [];
        list.push(c);
        seen.set(subj, list);
      });
      seen.forEach((cols) => {
        if (cols.length > 1) cols.forEach((c) => dupes.add(`${r}-${c}`));
      });
    });
    return dupes;
  }, [grid]);

  const handleCellClick = (r: number, c: number) => {
    if (!selected) {
      setSelected([r, c]);
      return;
    }
    const [sr, sc] = selected;
    if (sr === r && sc === c) {
      setSelected(null);
      return;
    }
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      const tmp = next[sr][sc];
      next[sr][sc] = next[r][c];
      next[r][c] = tmp;
      return next;
    });
    setSelected(null);
  };

  const markAttendance = (id: string, isPresent: boolean) => {
    setAttendance((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              present: item.present + (isPresent ? 1 : 0),
              total: item.total + 1,
            }
          : item
      )
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono text-[#60A5FA]">
            {tab === 'timetable'
              ? 'Click any two cells to swap and test collision checks'
              : 'Tap Present or Absent to recalculate live percentages'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.05] border border-white/10">
          {(['timetable', 'attendance'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-3 py-1 rounded-md text-xs font-mono font-medium transition-colors cursor-pointer ${
                tab === t
                  ? 'bg-[#3B82F6] text-white shadow-sm'
                  : 'text-[#9AA3B5] hover:text-white'
              }`}
            >
              {t === 'timetable' ? 'Timetable' : 'Attendance'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'timetable' ? (
        <div className="space-y-4">
          <div className="space-y-2">
            {grid.map((row, r) => (
              <div key={DAYS[r]} className="grid grid-cols-5 gap-2 items-center">
                <span className="font-mono text-xs text-[#9AA3B5]">
                  {DAYS[r]}
                </span>
                {row.map((subj, c) => {
                  const key = `${r}-${c}`;
                  const isSel = selected?.[0] === r && selected?.[1] === c;
                  const isCollision = collisionSet.has(key);
                  return (
                    <motion.button
                      key={`${key}-${subj}`}
                      layout
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCellClick(r, c)}
                      className={`py-3 rounded-lg font-mono text-xs font-medium border transition-colors cursor-pointer ${
                        isSel
                          ? 'bg-[#3B82F6] border-[#60A5FA] text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]'
                          : isCollision
                            ? 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold'
                            : 'bg-white/[0.04] border-white/10 text-white hover:border-[#3B82F6]/60'
                      }`}
                    >
                      {subj}
                    </motion.button>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-mono">
            {collisionSet.size === 0 ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>0 slot collisions detected</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-rose-400 font-semibold">
                <AlertTriangle className="w-4 h-4" />
                <span>{collisionSet.size} duplicate slots flagged</span>
              </span>
            )}

            {collisionSet.size > 0 && (
              <button
                type="button"
                onClick={() => {
                  setGrid(INITIAL_SCHEDULE);
                  setSelected(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3B82F6] text-white font-semibold hover:bg-[#60A5FA] transition-colors cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Auto-Resolve</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {attendance.map((item) => {
            const pct = Math.round((item.present / item.total) * 100);
            return (
              <div
                key={item.id}
                className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-white truncate">
                      {item.subject}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#60A5FA] ml-2">
                      {pct}% ({item.present}/{item.total})
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
                    <motion.div
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.3 }}
                      className="h-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] rounded-full"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => markAttendance(item.id, true)}
                    className="px-3 py-1.5 rounded-md bg-emerald-600 text-white text-[11px] font-mono font-medium hover:bg-emerald-500 transition-colors cursor-pointer"
                  >
                    + Present
                  </button>
                  <button
                    type="button"
                    onClick={() => markAttendance(item.id, false)}
                    className="px-3 py-1.5 rounded-md border border-white/15 bg-white/[0.04] text-white text-[11px] font-mono font-medium hover:border-rose-500 transition-colors cursor-pointer"
                  >
                    + Absent
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------- 03. IMAGE HISTORY VIEWER ENGINE (C) ---------- */
const OPS = ['Crop', 'Grayscale', 'Rotate 90°', 'Sharpen', 'Blur'];

function HistoryEngineLiveLab() {
  const [nodes, setNodes] = useState<string[]>(['Original', 'Crop', 'Sharpen']);
  const [ptr, setPtr] = useState(2);
  const [pendingOp, setPendingOp] = useState('Grayscale');

  const pushNode = () => {
    const trimmed = nodes.slice(0, ptr + 1);
    const updated = trimmed.length >= 6 ? [...trimmed.slice(1), pendingOp] : [...trimmed, pendingOp];
    setNodes(updated);
    setPtr(updated.length - 1);
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] font-mono text-[#FB7185]">
          Doubly Linked List & Undo/Redo Stack Memory Model
        </p>
        <p className="text-xs text-[#9AA3B5] mt-0.5">
          Push new operations, step backward/forward, or click any node to jump instantly
        </p>
      </div>

      {/* Add operation toolbar */}
      <div className="flex flex-wrap items-center gap-2">
        {OPS.map((op) => (
          <button
            key={op}
            type="button"
            onClick={() => setPendingOp(op)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
              pendingOp === op
                ? 'bg-white text-[#050608] border-white font-semibold'
                : 'bg-white/[0.04] border-white/10 text-[#C2C9D6] hover:border-[#E11D48]/60 hover:text-white'
            }`}
          >
            {op}
          </button>
        ))}
        <button
          type="button"
          onClick={pushNode}
          className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#E11D48] text-white text-xs font-mono font-semibold hover:bg-[#F43F5E] transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Push “{pendingOp}”</span>
        </button>
      </div>

      {/* Live node chain */}
      <div className="rounded-xl bg-[#05060A] border border-white/10 text-[#F8FAFC] p-5 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max py-2">
          {nodes.map((node, i) => {
            const isCur = i === ptr;
            const isRedo = i > ptr;
            return (
              <div key={`${node}-${i}`} className="flex items-center gap-2">
                <motion.button
                  layout
                  type="button"
                  onClick={() => setPtr(i)}
                  whileTap={{ scale: 0.94 }}
                  className={`rounded-xl px-4 py-3 text-left border font-mono transition-colors cursor-pointer min-w-[104px] ${
                    isCur
                      ? 'bg-[#E11D48] border-[#FB7185] text-white shadow-[0_0_24px_rgba(225,29,72,0.45)]'
                      : isRedo
                        ? 'bg-white/[0.03] border-dashed border-white/20 text-white/45 hover:text-white/80'
                        : 'bg-white/[0.07] border-white/15 text-white/85 hover:border-white/40'
                  }`}
                >
                  <p className="text-[10px] opacity-75">
                    0x{(0x10a0 + i * 0x18).toString(16)}
                  </p>
                  <p className="text-xs font-semibold mt-0.5">{node}</p>
                </motion.button>
                {i < nodes.length - 1 && (
                  <span className="flex flex-col text-white/35 shrink-0" aria-hidden="true">
                    <ArrowRight className="w-3.5 h-3.5" />
                    <ArrowLeft className="w-3.5 h-3.5 -mt-1" />
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#9AA3B5] tabular-nums">
          <span>
            prev: {ptr > 0 ? nodes[ptr - 1] : 'NULL'} · current:{' '}
            <strong className="text-white">{nodes[ptr]}</strong> · next:{' '}
            {ptr < nodes.length - 1 ? nodes[ptr + 1] : 'NULL'}
          </span>
          <span>O(1) pointer step</span>
        </div>
      </div>

      {/* Undo / Redo buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={ptr === 0}
          onClick={() => setPtr((p) => Math.max(0, p - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 bg-white/[0.04] text-white text-xs font-mono font-medium disabled:opacity-30 hover:border-[#E11D48] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Undo</span>
        </button>
        <button
          type="button"
          disabled={ptr === nodes.length - 1}
          onClick={() => setPtr((p) => Math.min(nodes.length - 1, p + 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 bg-white/[0.04] text-white text-xs font-mono font-medium disabled:opacity-30 hover:border-[#E11D48] transition-colors cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Redo</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setNodes(['Original', 'Crop', 'Sharpen']);
            setPtr(2);
          }}
          className="ml-auto text-xs font-mono text-[#9AA3B5] hover:text-white transition-colors cursor-pointer"
        >
          Reset list
        </button>
      </div>
    </div>
  );
}

/* ---------- MAIN CONSOLE ---------- */
const PROJECT_COLORS = [
  {
    bg: '#F59E0B',
    text: '#050608',
    label: '#FBBF24',
    gradient: 'linear-gradient(155deg, rgba(245,158,11,0.20) 0%, rgba(11,13,20,0.92) 65%)',
    border: 'rgba(245,158,11,0.35)',
    glow: '0 0 28px rgba(245,158,11,0.22)',
  },
  {
    bg: '#3B82F6',
    text: '#FFFFFF',
    label: '#60A5FA',
    gradient: 'linear-gradient(155deg, rgba(59,130,246,0.22) 0%, rgba(11,13,20,0.92) 65%)',
    border: 'rgba(59,130,246,0.38)',
    glow: '0 0 28px rgba(59,130,246,0.24)',
  },
  {
    bg: '#E11D48',
    text: '#FFFFFF',
    label: '#FB7185',
    gradient: 'linear-gradient(155deg, rgba(225,29,72,0.22) 0%, rgba(11,13,20,0.92) 65%)',
    border: 'rgba(225,29,72,0.38)',
    glow: '0 0 28px rgba(225,29,72,0.24)',
  },
];

export function InteractiveProjectConsole({ projects }: InteractiveProjectConsoleProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const project = projects[activeIdx] ?? projects[0];
  const colorTheme = PROJECT_COLORS[activeIdx % PROJECT_COLORS.length];
  if (!project) return null;

  return (
    <section
      id="projects"
      className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 md:py-24 scroll-mt-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p
            className="font-mono text-xs font-semibold tracking-wider mb-2 transition-colors duration-300"
            style={{ color: colorTheme.label }}
          >
            Interactive Workbench
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Try my projects live
          </h2>
        </div>

        {/* Smoked glass segmented project selector */}
        <div
          role="tablist"
          aria-label="Select project to interact with"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#0B0D14]/90 border border-white/12 backdrop-blur-md"
        >
          {projects.map((p, idx) => {
            const active = idx === activeIdx;
            const c = PROJECT_COLORS[idx % PROJECT_COLORS.length];
            const shortName = p.title.split('—')[0].trim().split(' ').slice(0, 2).join(' ');
            return (
              <button
                key={p.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className="relative px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer whitespace-nowrap"
                style={{ color: active ? c.text : '#9AA3B5' }}
              >
                {active && (
                  <motion.span
                    layoutId="projectConsoleTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: c.bg, boxShadow: c.glow }}
                  />
                )}
                <span className="relative z-10">
                  {p.index} · {shortName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main smoked obsidian glass console housing */}
      <AnimatePresence mode="wait">
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.985 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          className="cinema-glass rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          style={{ borderColor: colorTheme.border }}
        >
          {/* Jewel-lit left narrative strip */}
          <div
            className="lg:col-span-5 p-6 sm:p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8 text-white"
            style={{ background: colorTheme.gradient }}
          >
            <div className="space-y-4">
              <p
                className="font-mono text-xs tabular-nums font-semibold"
                style={{ color: colorTheme.label }}
              >
                {project.index} / {project.category} / {project.year}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#D1D5DB]">
                {project.summary}
              </p>

              <div className="pt-3 space-y-2.5 text-xs sm:text-sm">
                {project.processSteps.map((step, i) => (
                  <div key={step} className="flex items-start gap-2.5">
                    <span
                      className="font-mono text-[11px] font-bold pt-0.5 shrink-0"
                      style={{ color: colorTheme.label }}
                    >
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed text-[#E5E7EB]">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="grid grid-cols-3 gap-4">
                {project.outcomes.map((o) => (
                  <div key={o.label}>
                    <p
                      className="font-display text-lg font-extrabold tabular-nums"
                      style={{ color: colorTheme.label }}
                    >
                      {o.value}
                    </p>
                    <p className="text-[11px] text-[#9AA3B5]">{o.label}</p>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[11px] text-[#9AA3B5]">
                Stack: {project.stack} · {project.client}
              </p>
            </div>
          </div>

          {/* Right live working interactive mini-app */}
          <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
            {project.visualKind === 'aegis' && <AegisLiveLab />}
            {project.visualKind === 'management' && <ManagementLiveLab />}
            {project.visualKind === 'history-engine' && <HistoryEngineLiveLab />}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
