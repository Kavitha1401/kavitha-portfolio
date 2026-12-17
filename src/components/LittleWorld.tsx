import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  Clock,
  Copy,
  FileDown,
  Gamepad2,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { BunnyKeychainSvg } from './Illustrations';

export type ViewMode = 'world' | 'storybook' | 'game' | 'recruiter';
export type SkyMood = 'day' | 'sunset' | 'night';

interface LittleWorldProps {
  onNavigate: (view: ViewMode) => void;
  skyMood: SkyMood;
}

type HotspotId = 'pond' | 'duck' | 'cottage' | 'meadow';

const DUCK_SPEECHES = [
  "Quack! Click any landmark outside the window — or try my Dispatch Desk game!",
  'FinSight’s PostgreSQL queries run ~40% faster after our schema redesign.',
  '20+ async FastAPI endpoints, built and owned end-to-end.',
  'Azure OpenAI + RAG cut manual KPI analysis by ~65%!',
];

const MOOD_FILTER: Record<SkyMood, string> = {
  day: 'brightness-100 saturate-100',
  sunset: 'sepia-[.18] saturate-125 brightness-95',
  night: 'brightness-[0.82] saturate-90 hue-rotate-[12deg]',
};

const MARQUEE_ITEMS = [
  'Python & FastAPI',
  'PostgreSQL Optimization',
  'Azure OpenAI & RAG',
  'Role-Based Access Control (RBAC)',
  'Docker · AWS · GitHub Actions',
  'React · Next.js · TypeScript',
  '9.36 CGPA · BIT Bengaluru',
];

export const LittleWorld: React.FC<LittleWorldProps> = ({ onNavigate, skyMood }) => {
  const [activeHotspot, setActiveHotspot] = useState<HotspotId | null>(null);
  const [discovered, setDiscovered] = useState<Set<HotspotId>>(new Set());
  const [duckSpeechIdx, setDuckSpeechIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastCount, setToastCount] = useState(0);
  const [showToastPop, setShowToastPop] = useState(false);
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  const deskReveal = useReveal(0.1);
  const cardsReveal = useReveal(0.1);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setClockText(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 15000);
    return () => clearInterval(clockTimer);
  }, []);

  const selectHotspot = (id: HotspotId) => {
    setDiscovered((prev) => new Set(prev).add(id));
    if (id === 'duck') {
      setDuckSpeechIdx((i) => (i + 1) % DUCK_SPEECHES.length);
    }
    setActiveHotspot((curr) => (curr === id ? null : id));
  };

  const handleGiveToast = () => {
    setToastCount((c) => c + 1);
    setShowToastPop(true);
    setTimeout(() => setShowToastPop(false), 750);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="space-y-9 pb-16">
      {/* 1. COZY ROOM & WINDOW OVERLOOKING KAVITHA'S MEADOW */}
      <section className="bg-gingham-frame relative rounded-[34px] border-2 border-[#4A3B32] p-3.5 shadow-[0_8px_0_rgba(74,59,50,0.1)] sm:p-6">
        {/* Room Header Bar */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4A3B32] bg-[#FFFDF7] px-3 py-1 font-mono-code text-[11px] font-bold text-[#3B2F28]">
            <span>KAVITHA’S DESK WINDOW</span>
            <span className="text-[#6F5E54]">· {discovered.size}/4 explored</span>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#4A3B32] bg-[#FFE8EF] px-3 py-1 font-mono-code text-xs font-bold text-[#3B2F28]">
            <Clock size={13} />
            <span>{clockText}</span>
          </div>
        </div>

        {/* Rounded Window Frame */}
        <div className="relative overflow-hidden rounded-[26px] border-[3px] border-[#4A3B32] bg-[#FAF6EB]">
          {/* Hanging Bunny Keychain */}
          <div className="pointer-events-none absolute left-3 top-2 z-20 hidden sm:block animate-float-slow">
            <BunnyKeychainSvg size={42} />
          </div>

          <div className="relative aspect-[16/9] w-full min-h-[300px] max-h-[500px] overflow-hidden">
            <img
              src="/images/hero-meadow.jpg"
              alt="Window overlooking Kavitha's illustrated pastel meadow"
              className={`h-full w-full object-cover object-center transition duration-700 ${MOOD_FILTER[skyMood]}`}
            />

            {/* Soft top-center title floating cleanly in the sky */}
            <div className="pointer-events-none absolute inset-x-0 top-4 flex flex-col items-center px-4 text-center sm:top-6">
              <span className="rounded-full border border-[#4A3B32]/25 bg-[#FFFDF7]/92 px-3.5 py-0.5 font-mono-code text-[10px] font-semibold tracking-wide text-[#4A3B32] backdrop-blur-sm sm:text-[11px]">
                B KAVITHA · BACKEND & FULL STACK ENGINEER
              </span>
              <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#3B2F28] drop-shadow-[0_2px_0_rgba(255,253,247,0.95)] sm:text-5xl">
                A Little World of Mine
              </h1>
              <p className="mt-0.5 hidden font-hand text-lg text-[#4A3B32] drop-shadow-[0_1px_0_rgba(255,253,247,0.95)] sm:block">
                Click any landmark outside the window to inspect Kavitha’s craft
              </p>
            </div>

            {/* Speech bubble above Kavi the Duck */}
            {activeHotspot === 'duck' && (
              <div className="animate-pop-in pointer-events-none absolute bottom-[36%] left-1/2 z-20 w-max max-w-[85%] -translate-x-1/2 rounded-2xl border-2 border-[#4A3B32] bg-[#FFFDF7] px-4 py-2 text-center font-hand text-sm font-bold text-[#3B2F28] shadow-[0_3px_0_#4A3B32] sm:text-base">
                {DUCK_SPEECHES[duckSpeechIdx]}
              </div>
            )}

            {/* Interactive Map Pin Hotspots */}
            {[
              {
                id: 'pond' as HotspotId,
                label: 'The Pond',
                pos: 'bottom-[24%] left-[12%] sm:left-[15%]',
                activeBg: 'bg-[#BAE0FF]',
              },
              {
                id: 'duck' as HotspotId,
                label: 'Kavi the Duck',
                pos: 'bottom-[9%] left-1/2 -translate-x-1/2',
                activeBg: 'bg-[#FDE68A]',
              },
              {
                id: 'cottage' as HotspotId,
                label: 'Cozy Cottage',
                pos: 'right-[10%] top-[36%] sm:right-[13%]',
                activeBg: 'bg-[#FFB5C8]',
              },
              {
                id: 'meadow' as HotspotId,
                label: 'Tech Meadow',
                pos: 'bottom-[14%] right-[8%] sm:right-[12%]',
                activeBg: 'bg-[#CFE3C3]',
              },
            ].map((pin) => {
              const isActive = activeHotspot === pin.id;
              const isSeen = discovered.has(pin.id);
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => selectHotspot(pin.id)}
                  className={`absolute ${pin.pos} z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#4A3B32] px-3 py-1 font-display text-[11px] font-semibold shadow-[0_3px_0_rgba(74,59,50,0.2)] transition hover:scale-105 sm:text-xs ${
                    isActive ? pin.activeBg : 'bg-[#FFFDF7]/95'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSeen ? 'bg-[#65A30D]' : 'bg-[#F59E0B] animate-pulse'
                    }`}
                  />
                  <span>{pin.label}</span>
                </button>
              );
            })}
          </div>

          {/* Contextual Story Drawer */}
          {activeHotspot && activeHotspot !== 'duck' && (
            <div className="animate-pop-in relative border-t-2 border-[#4A3B32] bg-[#FFFDF7] px-6 py-5 md:px-8">
              <button
                type="button"
                onClick={() => setActiveHotspot(null)}
                className="absolute right-5 top-5 cursor-pointer rounded-full bg-[#FAF6EB] p-1.5 text-[#4A3B32] hover:bg-[#FFE8EF]"
                aria-label="Close detail"
              >
                <X size={16} />
              </button>

              {activeHotspot === 'cottage' && (
                <div className="pr-8">
                  <h2 className="font-display text-xl font-bold text-[#3B2F28]">
                    Inside the Cottage — Engineering Philosophy
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#574940]">
                    {PROFILE.summary}
                  </p>
                </div>
              )}

              {activeHotspot === 'pond' && (
                <div className="pr-8">
                  <h2 className="font-display text-xl font-bold text-[#3B2F28]">
                    Pond Ripples — Measurable Impact
                  </h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-[#FFF7D6] p-4">
                      <div className="font-display text-2xl font-bold text-[#3B2F28]">~40%</div>
                      <div className="mt-0.5 text-xs font-semibold text-[#574940]">
                        Faster PostgreSQL queries on FinSight across 20+ REST APIs
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#EBF6FF] p-4">
                      <div className="font-display text-2xl font-bold text-[#3B2F28]">~65%</div>
                      <div className="mt-0.5 text-xs font-semibold text-[#574940]">
                        Manual KPI analysis reduced via Azure OpenAI + RAG
                      </div>
                    </div>
                    <div className="rounded-2xl bg-[#FFE8EF] p-4">
                      <div className="font-display text-2xl font-bold text-[#3B2F28]">200+</div>
                      <div className="mt-0.5 text-xs font-semibold text-[#574940]">
                        Employees served by Elite’s multi-level approval workflows
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeHotspot === 'meadow' && (
                <div className="pr-8">
                  <h2 className="font-display text-xl font-bold text-[#3B2F28]">
                    Tech Meadow — Core Stack
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      'Python',
                      'FastAPI',
                      'PostgreSQL',
                      'SQLAlchemy',
                      'REST APIs',
                      'Asyncio',
                      'RBAC',
                      'Redis',
                      'Docker',
                      'AWS & Azure',
                      'React & Next.js',
                      'Azure OpenAI & RAG',
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#CFE3C3]/80 px-3 py-1 font-mono-code text-xs font-semibold text-[#3B2F28]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Window Sill Quick-Launch Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="font-hand text-base font-bold text-[#3B2F28] sm:text-lg">
            Welcome to my desk — catch some toast with Kavi or jump straight to my resume.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('game')}
              className="pill-btn bg-[#FDE68A] px-4 py-1.5 text-xs sm:text-sm hover:bg-[#fcd965]"
            >
              <Gamepad2 size={15} /> Play Toast Catcher
            </button>
            <button
              type="button"
              onClick={() => onNavigate('recruiter')}
              className="pill-btn bg-[#CFE3C3] px-4 py-1.5 text-xs sm:text-sm hover:bg-[#bdd7ae]"
            >
              <Briefcase size={15} /> For Recruiters
            </button>
          </div>
        </div>
      </section>

      {/* 2. KINETIC STACK MARQUEE */}
      <div className="overflow-hidden rounded-full border-2 border-[#4A3B32] bg-[#FFF8DB] py-2.5 shadow-[0_3px_0_rgba(74,59,50,0.08)]">
        <div className="animate-marquee flex items-center gap-6 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-2 font-display text-xs font-semibold text-[#3B2F28] sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full border border-[#4A3B32] bg-[#FFB5C8]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. UNIFIED DESK MAT: POLAROID + PERSONAL BRAND + DIRECT LINKS */}
      <section
        ref={deskReveal.ref}
        className="rounded-[32px] border-2 border-[#4A3B32] bg-[#FAF5E8] p-6 shadow-[0_6px_0_rgba(74,59,50,0.09)] md:p-9"
      >
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div
            className={`flex flex-col items-center md:col-span-5 transition-all duration-700 ${
              deskReveal.visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative rotate-[-1.5deg] rounded-[28px] border-2 border-[#4A3B32] bg-[#FFFDF7] p-4 shadow-[0_6px_0_rgba(74,59,50,0.1)] transition hover:rotate-0">
              <img
                src="/images/duck-mascot.jpg"
                alt="Kavi the Duck holding buttered toast"
                className="h-56 w-56 rounded-2xl object-cover sm:h-60 sm:w-60"
              />
              {showToastPop && (
                <span className="animate-bounce absolute right-6 top-6 rounded-full border border-[#4A3B32] bg-[#FDE68A] px-2.5 py-1 font-hand text-sm font-bold">
                  +1 Toast!
                </span>
              )}
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-hand text-lg font-bold text-[#3B2F28]">Kavi & Toast</span>
                <button
                  type="button"
                  onClick={handleGiveToast}
                  className="cursor-pointer rounded-full border border-[#4A3B32] bg-[#FFF7D6] px-3 py-1 font-display text-xs font-semibold text-[#3B2F28] transition hover:bg-[#FDE68A]"
                >
                  Give Toast ({toastCount})
                </button>
              </div>
            </div>
          </div>

          <div
            className={`space-y-4 text-center md:col-span-7 md:text-left transition-all duration-700 delay-150 ${
              deskReveal.visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#CFE3C3] px-3 py-1 text-xs font-bold text-[#3B2F28]">
              <MapPin size={12} /> {PROFILE.location}
            </div>

            <h2 className="font-display text-3xl font-bold leading-tight text-[#3B2F28]">
              Serious backend engineering, in a wonderfully cozy world.
            </h2>

            <p className="text-base leading-relaxed text-[#574940]">
              I’m <strong>{PROFILE.name}</strong>, a Solution Developer at{' '}
              <strong>Tata Technologies Limited</strong>. I love turning complex enterprise workflows—from multi-tenant RBAC and SQL optimization to RAG-assisted analytics—into reliable, joyful software.
            </p>

            <div className="flex flex-wrap justify-center gap-2.5 pt-1 md:justify-start">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="pill-btn bg-[#FFFDF7] text-xs sm:text-sm no-underline"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pill-btn bg-[#EBF6FF] text-xs sm:text-sm no-underline"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href="/B_Kavitha_Resume.pdf"
                download="B_Kavitha_Resume.pdf"
                className="pill-btn bg-[#CFE3C3] text-xs sm:text-sm no-underline"
              >
                <FileDown size={14} /> Download Resume
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="pill-btn bg-[#FFF7D6] text-xs sm:text-sm"
              >
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                {copiedEmail ? 'Email Copied!' : 'Copy Email'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. THREE CONNECTED EXPERIENCES */}
      <section ref={cardsReveal.ref}>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              id: 'game' as ViewMode,
              bg: 'bg-[#FFFBEB]',
              iconBg: 'bg-[#FDE68A]',
              icon: <Gamepad2 size={20} />,
              title: "Kavi's Toast Catcher",
              desc: 'Slide left & right to catch falling toast, berries, and stars while dodging muddy boots!',
              cta: 'Play Toast Catcher',
              ctaIcon: <ArrowRight size={15} />,
              delay: 'delay-0',
            },
            {
              id: 'storybook' as ViewMode,
              bg: 'bg-[#FFF3F6]',
              iconBg: 'bg-[#FFB5C8]',
              icon: <BookOpen size={20} />,
              title: 'My Storybook',
              desc: 'Explore the FinSight Architecture Spotlight, Elite, FCATT, side projects & education.',
              cta: 'Open Storybook',
              ctaIcon: <ArrowRight size={15} />,
              delay: 'delay-100',
            },
            {
              id: 'recruiter' as ViewMode,
              bg: 'bg-[#F2F8EE]',
              iconBg: 'bg-[#CFE3C3]',
              icon: <Briefcase size={20} />,
              title: 'For Recruiters',
              desc: 'Fast, scannable 1-page executive summary with metrics, stack & print-to-PDF resume.',
              cta: 'View Resume',
              ctaIcon: <Sparkles size={15} />,
              delay: 'delay-200',
            },
          ].map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className={`story-card group flex cursor-pointer flex-col justify-between ${card.bg} p-6 text-left transition-all duration-700 ${card.delay} ${
                cardsReveal.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.iconBg} text-[#3B2F28]`}
                >
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#3B2F28]">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#574940]">{card.desc}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#3B2F28] transition group-hover:translate-x-1">
                {card.cta} {card.ctaIcon}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
