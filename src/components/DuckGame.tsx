import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Database,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';

type ModuleId = 'rbac' | 'redis' | 'postgres' | 'rag' | 'async';

interface PipelineModule {
  id: ModuleId;
  name: string;
  short: string;
  desc: string;
  bg: string;
  icon: React.ReactNode;
}

interface PacketSpec {
  id: string;
  label: string;
  kind: 'normal' | 'auth' | 'heavy' | 'ai' | 'burst';
  emoji: string;
}

interface LevelSpec {
  id: number;
  title: string;
  project: string;
  brief: string;
  hint: string;
  required: ModuleId[];
  packets: PacketSpec[];
  rewardTitle: string;
  rewardDetail: string;
}

const MODULES: Record<ModuleId, PipelineModule> = {
  rbac: {
    id: 'rbac',
    name: 'RBAC Guard',
    short: 'RBAC',
    desc: 'Blocks unauthorized & cross-LoB requests',
    bg: 'bg-[#FFE8EF]',
    icon: <ShieldCheck size={16} />,
  },
  redis: {
    id: 'redis',
    name: 'Redis Cache',
    short: 'Redis',
    desc: 'Serves repeat reads in <15ms',
    bg: 'bg-[#EBF6FF]',
    icon: <Zap size={16} />,
  },
  postgres: {
    id: 'postgres',
    name: 'Indexed Postgres',
    short: 'Postgres',
    desc: 'Cuts query time by ~40% under load',
    bg: 'bg-[#CFE3C3]',
    icon: <Database size={16} />,
  },
  rag: {
    id: 'rag',
    name: 'Azure OpenAI RAG',
    short: 'RAG AI',
    desc: 'Auto-generates KPI insights (~65% faster)',
    bg: 'bg-[#FFF7D6]',
    icon: <Sparkles size={16} />,
  },
  async: {
    id: 'async',
    name: 'Async Worker',
    short: 'AsyncIO',
    desc: 'Handles concurrent scrapers without blocking',
    bg: 'bg-[#F3E8FF]',
    icon: <Cpu size={16} />,
  },
};

const LEVELS: LevelSpec[] = [
  {
    id: 1,
    title: 'Level 1 · FinSight Launch',
    project: 'FinSight (50+ Concurrent Users)',
    brief:
      'Forecast queries, unauthorized probes, and KPI insight requests are hitting FinSight. Wire 3 modules to secure & accelerate the pipeline!',
    hint: 'Think: Security first (RBAC), fast DB reads (Indexed Postgres), and AI KPI summaries (RAG).',
    required: ['rbac', 'postgres', 'rag'],
    packets: [
      { id: 'p1', label: 'LoB Forecast', kind: 'heavy', emoji: '📊' },
      { id: 'p2', label: 'Rogue Guest', kind: 'auth', emoji: '🕵️' },
      { id: 'p3', label: 'KPI Summary', kind: 'ai', emoji: '✨' },
      { id: 'p4', label: 'Variance Read', kind: 'heavy', emoji: '📈' },
      { id: 'p5', label: 'Bad Token', kind: 'auth', emoji: '🚫' },
    ],
    rewardTitle: 'FinSight Architecture Unlocked!',
    rewardDetail:
      '20+ async FastAPI endpoints, org/project RBAC across 6 LoBs, ~40% faster PostgreSQL queries, and Azure OpenAI RAG cutting manual analysis by ~65%.',
  },
  {
    id: 2,
    title: 'Level 2 · Elite Approvals',
    project: 'Elite (200+ Employees)',
    brief:
      'Peak recognition season! 200+ employees are checking live nomination dashboards while managers approve workflows. Keep latency under 50ms!',
    hint: 'You need RBAC for approval hierarchy, Redis to cache live dashboards, and Indexed Postgres for fast reports.',
    required: ['rbac', 'redis', 'postgres'],
    packets: [
      { id: 'p1', label: 'Nomination', kind: 'heavy', emoji: '🏆' },
      { id: 'p2', label: 'Dashboard Hit', kind: 'normal', emoji: '⚡' },
      { id: 'p3', label: 'Unauth Edit', kind: 'auth', emoji: '🔒' },
      { id: 'p4', label: 'Live Leaderboard', kind: 'normal', emoji: '📋' },
      { id: 'p5', label: 'Report Export', kind: 'heavy', emoji: '📑' },
    ],
    rewardTitle: 'Elite Architecture Unlocked!',
    rewardDetail:
      'Multi-level approval hierarchy serving 200+ employees with 12+ REST APIs and ~50% faster report generation.',
  },
  {
    id: 3,
    title: 'Level 3 · Tool Radar Burst',
    project: 'Tool Radar (15+ Categories)',
    brief:
      'Reddit & Hacker News scrapers are firing concurrently across 15+ categories! Prevent event-loop blocking and serve ranked trends fast.',
    hint: 'Use Async Worker for concurrent scrapers, Redis Cache for hot rankings, and Indexed Postgres for storage.',
    required: ['async', 'redis', 'postgres'],
    packets: [
      { id: 'p1', label: 'Reddit Scrape', kind: 'burst', emoji: '📡' },
      { id: 'p2', label: 'HN Top 50', kind: 'burst', emoji: '🔥' },
      { id: 'p3', label: 'Trend Read', kind: 'normal', emoji: '⭐' },
      { id: 'p4', label: 'Rank Update', kind: 'heavy', emoji: '🧮' },
      { id: 'p5', label: 'Feed Cache', kind: 'normal', emoji: '🚀' },
    ],
    rewardTitle: 'Tool Radar Architecture Unlocked!',
    rewardDetail:
      'Async FastAPI scrapers + weighted ranking algorithm (recency, upvote velocity, sentiment) containerized with Docker & deployed to AWS via GitHub Actions.',
  },
];

function playChime(freq: number, dur = 0.12, type: OscillatorType = 'sine', enabled = true) {
  if (!enabled) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.07, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch {
    // ignore audio restrictions
  }
}

export const DuckGame: React.FC = () => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [slots, setSlots] = useState<(ModuleId | null)[]>([null, null, null]);
  const [activeSlot, setActiveSlot] = useState<number>(0);
  const [running, setRunning] = useState(false);
  const [stepIndex, setStepIndex] = useState<number>(-1); // -1 idle, 0..2 slots, 3 done
  const [packetResults, setPacketResults] = useState<{ id: string; ok: boolean; msg: string }[]>([]);
  const [wonLevels, setWonLevels] = useState<number[]>([]);
  const [soundOn, setSoundOn] = useState(true);
  const [duckBubble, setDuckBubble] = useState(
    'Pick a slot below, wire 3 backend modules, and hit Run Pipeline!'
  );
  const [showHint, setShowHint] = useState(false);

  const timersRef = useRef<number[]>([]);
  const level = LEVELS[levelIdx];

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const selectLevel = (idx: number) => {
    clearTimers();
    setLevelIdx(idx);
    setSlots([null, null, null]);
    setActiveSlot(0);
    setRunning(false);
    setStepIndex(-1);
    setPacketResults([]);
    setShowHint(false);
    setDuckBubble(`Ready for ${LEVELS[idx].project}! Wire the 3 pipeline slots.`);
  };

  const placeModule = (modId: ModuleId) => {
    if (running) return;
    playChime(520, 0.08, 'triangle', soundOn);
    setSlots((prev) => {
      const next = [...prev];
      const existingIdx = next.indexOf(modId);
      if (existingIdx !== -1) next[existingIdx] = null;
      next[activeSlot] = modId;

      // Auto-select next empty slot for effortless flow
      const nextEmpty = next.findIndex((s, i) => s === null && i !== activeSlot);
      if (nextEmpty !== -1) {
        setActiveSlot(nextEmpty);
      } else {
        setActiveSlot((activeSlot + 1) % 3);
      }
      return next;
    });
    setPacketResults([]);
    setStepIndex(-1);
  };

  const clearSlot = (idx: number) => {
    if (running) return;
    setSlots((prev) => {
      const next = [...prev];
      next[idx] = null;
      return next;
    });
    setActiveSlot(idx);
    setPacketResults([]);
    setStepIndex(-1);
  };

  const runPipeline = () => {
    if (running) return;
    if (slots.some((s) => s === null)) {
      playChime(240, 0.14, 'sawtooth', soundOn);
      setDuckBubble('Quack! Fill all 3 pipeline slots before running!');
      return;
    }

    clearTimers();
    setRunning(true);
    setPacketResults([]);
    setStepIndex(0);
    setDuckBubble('Routing incoming requests through your pipeline...');
    playChime(440, 0.1, 'sine', soundOn);

    const chosen = new Set(slots as ModuleId[]);

    // Animate across 3 stages
    const t1 = window.setTimeout(() => {
      setStepIndex(1);
      playChime(520, 0.1, 'sine', soundOn);
    }, 550);

    const t2 = window.setTimeout(() => {
      setStepIndex(2);
      playChime(600, 0.1, 'sine', soundOn);
    }, 1100);

    const t3 = window.setTimeout(() => {
      setStepIndex(3);
      setRunning(false);

      // Evaluate every packet against chosen modules
      const results = level.packets.map((pkt) => {
        if (pkt.kind === 'auth' && !chosen.has('rbac')) {
          return { id: pkt.id, ok: false, msg: `${pkt.emoji} ${pkt.label}: Unauthorized leak!` };
        }
        if (pkt.kind === 'heavy' && !chosen.has('postgres')) {
          return { id: pkt.id, ok: false, msg: `${pkt.emoji} ${pkt.label}: Slow Query (820ms)` };
        }
        if (pkt.kind === 'ai' && !chosen.has('rag')) {
          return { id: pkt.id, ok: false, msg: `${pkt.emoji} ${pkt.label}: Manual work needed` };
        }
        if (pkt.kind === 'burst' && !chosen.has('async')) {
          return { id: pkt.id, ok: false, msg: `${pkt.emoji} ${pkt.label}: Event loop blocked!` };
        }
        if (pkt.kind === 'normal' && !chosen.has('redis') && level.required.includes('redis')) {
          return { id: pkt.id, ok: false, msg: `${pkt.emoji} ${pkt.label}: Cache miss (190ms)` };
        }
        return {
          id: pkt.id,
          ok: true,
          msg:
            pkt.kind === 'auth'
              ? `${pkt.emoji} ${pkt.label}: Blocked by RBAC`
              : `${pkt.emoji} ${pkt.label}: 200 OK (14ms)`,
        };
      });

      setPacketResults(results);
      const passedAll = results.every((r) => r.ok);

      if (passedAll) {
        playChime(784, 0.16, 'triangle', soundOn);
        window.setTimeout(() => playChime(988, 0.22, 'triangle', soundOn), 120);
        setWonLevels((prev) => (prev.includes(level.id) ? prev : [...prev, level.id]));
        setDuckBubble('200 OK! Clean architecture — you nailed the SLA!');
      } else {
        playChime(230, 0.18, 'sawtooth', soundOn);
        const firstFail = results.find((r) => !r.ok);
        setDuckBubble(`Bottleneck! ${firstFail?.msg || 'Swap a module and retry!'}`);
      }
    }, 1650);

    timersRef.current = [t1, t2, t3];
  };

  const levelWon = wonLevels.includes(level.id);

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-14">
      {/* Desk Header with Kavi Mascot */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#4A3B32] bg-[#FFF8DB] p-5 shadow-[0_5px_0_rgba(74,59,50,0.1)]">
        <div className="flex items-center gap-4">
          <img
            src="/images/duck-mascot.jpg"
            alt="Kavi at the Dispatch Desk"
            className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#4A3B32] object-cover"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-2xl font-bold text-[#3B2F28]">
                Kavi’s Dispatch Desk
              </h2>
              <span className="rounded-full bg-[#CFE3C3] px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-[#3B2F28]">
                {wonLevels.length}/{LEVELS.length} Systems Solved
              </span>
            </div>
            <p className="mt-1 font-hand text-base text-[#574940]">{duckBubble}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="pill-btn bg-[#FFFDF7] px-3 py-1.5 text-xs"
            title="Toggle sound"
          >
            {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
          <button
            type="button"
            onClick={() => selectLevel(levelIdx)}
            className="pill-btn bg-[#FFE8EF] px-3 py-1.5 text-xs"
          >
            <RotateCcw size={14} /> Reset Level
          </button>
        </div>
      </div>

      {/* Level Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {LEVELS.map((lvl, idx) => {
          const active = idx === levelIdx;
          const solved = wonLevels.includes(lvl.id);
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => selectLevel(idx)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 font-display text-xs font-semibold transition sm:text-sm ${
                active
                  ? 'border-[#4A3B32] bg-[#FDE68A] text-[#3B2F28] shadow-[0_3px_0_rgba(74,59,50,0.14)]'
                  : 'border-[#4A3B32]/25 bg-[#FFFDF7] text-[#574940] hover:bg-[#FAF6EB]'
              }`}
            >
              {solved && <CheckCircle2 size={15} className="text-[#4D7C0F]" />}
              <span>{lvl.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Puzzle Board */}
      <div className="bg-grid-paper rounded-[28px] border-2 border-[#4A3B32] p-5 shadow-[0_6px_0_rgba(74,59,50,0.1)] md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-dashed border-[#4A3B32]/20 pb-4">
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-wide text-[#7A5B47]">
              {level.project}
            </span>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#3B2F28]">{level.brief}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="cursor-pointer rounded-full bg-[#FFF7D6] px-3 py-1 font-display text-xs font-semibold text-[#3B2F28] hover:bg-[#FDE68A]"
          >
            {showHint ? 'Hide Hint' : 'Need a Hint?'}
          </button>
        </div>

        {showHint && (
          <div className="animate-pop-in mt-3 rounded-2xl bg-[#FFF7D6] px-4 py-2.5 font-hand text-base text-[#3B2F28]">
            💡 {level.hint}
          </div>
        )}

        {/* Incoming Request Queue */}
        <div className="mt-5">
          <div className="mb-2 font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#6F5E54]">
            Incoming Requests ({level.packets.length})
          </div>
          <div className="flex flex-wrap gap-2">
            {level.packets.map((pkt) => (
              <span
                key={pkt.id}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#4A3B32]/30 bg-[#FFFDF7] px-3 py-1.5 text-xs font-bold text-[#3B2F28]"
              >
                <span>{pkt.emoji}</span>
                <span>{pkt.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* 3 Interactive Pipeline Slots */}
        <div className="mt-6">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#6F5E54]">
              Your Backend Pipeline (Click a slot, then pick a module below)
            </span>
            {running && (
              <span className="animate-pulse rounded-full bg-[#FDE68A] px-3 py-0.5 font-mono-code text-[11px] font-bold text-[#3B2F28]">
                ● Routing Packet → {stepIndex < 3 ? `Stage 0${stepIndex + 1}` : 'Output'}
              </span>
            )}
          </div>

          <div className="grid items-center gap-3 md:grid-cols-11">
            {/* Client Node */}
            <div className="md:col-span-2 rounded-2xl border-2 border-[#4A3B32] bg-[#EBF6FF] p-3 text-center">
              <div className="font-mono-code text-[10px] font-bold text-[#574940]">INPUT</div>
              <div className="mt-0.5 font-display text-sm font-bold text-[#3B2F28]">Client Traffic</div>
            </div>

            {/* 3 Slots */}
            <div className="md:col-span-7 grid gap-3 sm:grid-cols-3">
              {slots.map((modId, idx) => {
                const mod = modId ? MODULES[modId] : null;
                const isSelected = activeSlot === idx && !running;
                const isLit = running && stepIndex === idx;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => (mod ? clearSlot(idx) : setActiveSlot(idx))}
                    className={`relative flex min-h-[86px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition ${
                      isLit
                        ? 'scale-105 border-[#4A3B32] bg-[#FDE68A] shadow-md'
                        : isSelected
                          ? 'border-[#4A3B32] bg-[#FFFDF7] ring-4 ring-[#FDE68A]/70'
                          : mod
                            ? `border-[#4A3B32] ${mod.bg}`
                            : 'border-dashed border-[#4A3B32]/40 bg-[#FFFDF7]/80 hover:bg-[#FFFDF7]'
                    }`}
                  >
                    <span className="font-mono-code text-[10px] font-bold text-[#6F5E54]">
                      STAGE 0{idx + 1}
                    </span>
                    {mod ? (
                      <>
                        <div className="mt-1 flex items-center gap-1.5 font-display text-sm font-bold text-[#3B2F28]">
                          {mod.icon}
                          <span>{mod.name}</span>
                        </div>
                        <span className="mt-0.5 text-[10px] font-semibold text-[#574940]">
                          Click to remove
                        </span>
                      </>
                    ) : (
                      <span className="mt-1 font-hand text-sm text-[#6F5E54]">
                        + Assign Module
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Output Node */}
            <div
              className={`md:col-span-2 rounded-2xl border-2 border-[#4A3B32] p-3 text-center transition ${
                stepIndex === 3 && levelWon ? 'bg-[#CFE3C3]' : 'bg-[#FFFDF7]'
              }`}
            >
              <div className="font-mono-code text-[10px] font-bold text-[#574940]">OUTPUT</div>
              <div className="mt-0.5 font-display text-sm font-bold text-[#3B2F28]">
                {stepIndex === 3 ? (levelWon ? '200 OK!' : 'Bottleneck') : 'Response'}
              </div>
            </div>
          </div>
        </div>

        {/* Module Toolbox */}
        <div className="mt-6">
          <div className="mb-2 font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#6F5E54]">
            Available Architecture Modules
          </div>
          <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {(Object.values(MODULES) as PipelineModule[]).map((mod) => {
              const placed = slots.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  disabled={running}
                  onClick={() => placeModule(mod.id)}
                  className={`flex cursor-pointer flex-col items-start rounded-2xl border-2 p-3 text-left transition ${
                    placed
                      ? 'border-[#4A3B32] bg-[#FAF6EB] opacity-65'
                      : `border-[#4A3B32] ${mod.bg} hover:-translate-y-0.5 shadow-[0_3px_0_rgba(74,59,50,0.12)]`
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-display text-sm font-bold text-[#3B2F28]">
                    {mod.icon}
                    <span>{mod.name}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#574940]">{mod.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Run Pipeline CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#4A3B32]/20 pt-5">
          <button
            type="button"
            disabled={running}
            onClick={runPipeline}
            className="pill-btn bg-[#FFB5C8] px-6 py-2.5 text-sm font-bold hover:bg-[#ffa3bb] disabled:opacity-60"
          >
            <Play size={16} className="fill-current" />
            {running ? 'Simulating Traffic...' : 'Run Pipeline'}
          </button>

          {levelWon && levelIdx < LEVELS.length - 1 && (
            <button
              type="button"
              onClick={() => selectLevel(levelIdx + 1)}
              className="pill-btn bg-[#CFE3C3] px-5 py-2.5 text-sm font-bold"
            >
              Next Level →
            </button>
          )}
        </div>

        {/* Live Packet Simulation Results */}
        {packetResults.length > 0 && (
          <div className="animate-pop-in mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {packetResults.map((res) => (
              <div
                key={res.id}
                className={`rounded-xl border-2 px-3 py-2 text-xs font-bold ${
                  res.ok
                    ? 'border-[#4A3B32] bg-[#CFE3C3]/75 text-[#3B2F28]'
                    : 'border-[#E11D48] bg-[#FFE8EF] text-[#9F1239]'
                }`}
              >
                {res.msg}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Unlocked Verified Architecture Cards */}
      {wonLevels.length > 0 && (
        <div className="space-y-4">
          {wonLevels.length === LEVELS.length && (
            <div className="animate-pop-in rounded-3xl border-2 border-[#4A3B32] bg-[#CFE3C3] p-5 text-center shadow-[0_5px_0_rgba(74,59,50,0.1)]">
              <div className="font-display text-xl font-bold text-[#3B2F28]">
                🎉 Master Architect! All {LEVELS.length} Production Systems Solved!
              </div>
              <p className="mt-1 text-sm text-[#3B2F28]">
                You just routed FinSight, Elite, and Tool Radar the exact way Kavitha designed them in production.
              </p>
            </div>
          )}

          <h3 className="font-display text-xl font-bold text-[#3B2F28]">
            Unlocked System Architectures ({wonLevels.length}/{LEVELS.length})
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {LEVELS.filter((l) => wonLevels.includes(l.id)).map((l) => (
              <div
                key={l.id}
                className="animate-pop-in story-card bg-[#FFFDF7] p-5"
              >
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#CFE3C3] px-2.5 py-0.5 text-[11px] font-bold text-[#3B2F28]">
                  <CheckCircle2 size={12} /> {l.rewardTitle}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#574940]">{l.rewardDetail}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
