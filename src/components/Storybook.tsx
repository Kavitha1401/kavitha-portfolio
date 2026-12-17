import React, { useState } from 'react';
import { Award, BookOpen, Code2, GraduationCap, Layers, Sparkles } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PERSONAL_PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { FlowerSvg } from './Illustrations';

type Chapter = 'origin' | 'experience' | 'projects' | 'skills';
type ArchTab = 'rbac' | 'postgres' | 'rag';

const ARCH_SPOTLIGHT: Record<
  ArchTab,
  { label: string; flow: string[]; summary: string; badge: string }
> = {
  rbac: {
    label: 'Async FastAPI + RBAC',
    flow: ['React UI', 'FastAPI Async Router', 'Org + Project RBAC Guard', 'SQLAlchemy ORM'],
    summary:
      'Enforces organization- and project-level permissions across 6 Lines of Business, with audit logging, user invitation, and freeze-window workflows.',
    badge: '20+ REST APIs · 50+ Concurrent Users',
  },
  postgres: {
    label: 'PostgreSQL Optimization',
    flow: ['Forecast Query', 'Redesigned Schema', 'Indexed Joins & Aggregation', 'KPI Payload'],
    summary:
      'Eliminated redundant joins and normalized forecast/variance tables, improving average query performance by ~40% under concurrent load.',
    badge: '~40% Faster Queries',
  },
  rag: {
    label: 'Azure OpenAI + RAG',
    flow: ['Quarterly Variance Data', 'Context Retrieval', 'Azure OpenAI Prompt', 'Executive KPI Summary'],
    summary:
      'Auto-generates plain-English financial insights directly for KPI dashboards, cutting manual quarterly analysis by ~65%.',
    badge: '~65% Less Manual Analysis',
  },
};

const CARD_SURFACE: Record<string, string> = {
  pink: 'bg-[#FFF3F6]',
  yellow: 'bg-[#FFFBEB]',
  blue: 'bg-[#F0F8FF]',
  sage: 'bg-[#F2F8EE]',
  peach: 'bg-[#FFF5EC]',
};

export const Storybook: React.FC = () => {
  const [chapter, setChapter] = useState<Chapter>('experience');
  const [archTab, setArchTab] = useState<ArchTab>('rbac');

  const tabs: { id: Chapter; label: string; emoji: string; bg: string }[] = [
    { id: 'experience', label: 'Ch. 1: Experience', emoji: '💼', bg: 'bg-[#FFB5C8]' },
    { id: 'projects', label: 'Ch. 2: Projects', emoji: '🛠️', bg: 'bg-[#BAE0FF]' },
    { id: 'skills', label: 'Ch. 3: Spellbook', emoji: '✨', bg: 'bg-[#FDE68A]' },
    { id: 'origin', label: 'Ch. 4: Origin & Edu', emoji: '🎓', bg: 'bg-[#CFE3C3]' },
  ];

  return (
    <div className="mx-auto max-w-5xl pb-14">
      {/* Storybook Header Banner */}
      <div className="mb-6 flex flex-col items-center justify-between gap-4 rounded-3xl border-2 border-[#4A3B32] bg-[#FFF8DB] p-5 shadow-[0_5px_0_rgba(74,59,50,0.1)] sm:flex-row">
        <div className="flex items-center gap-4">
          <img
            src="/images/duck-mascot.jpg"
            alt="Kavi the Duck"
            className="h-[74px] w-[74px] shrink-0 rounded-2xl border-2 border-[#4A3B32] object-cover"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7] px-2.5 py-0.5 text-xs font-bold text-[#3B2F28]">
              <BookOpen size={12} /> SCRAPBOOK EDITION
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#3B2F28]">
              Kavitha’s Engineering Storybook
            </h2>
            <p className="font-hand text-base text-[#6F5E54]">
              Flip through the folder tabs to explore my journey, enterprise systems, and side projects.
            </p>
          </div>
        </div>
        <FlowerSvg size={40} color="#FFB5C8" className="hidden sm:block" />
      </div>

      {/* Folder Tabs */}
      <div className="flex flex-wrap gap-2 px-4">
        {tabs.map((tab) => {
          const active = chapter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setChapter(tab.id)}
              className={`cursor-pointer rounded-t-2xl border-2 border-b-0 border-[#4A3B32] px-4 py-2.5 font-display text-sm font-semibold transition sm:text-base ${
                active
                  ? `${tab.bg} -translate-y-0.5 text-[#3B2F28]`
                  : 'bg-[#F5EFE0] text-[#6F5E54] hover:bg-[#FFFDF7]'
              }`}
            >
              <span className="mr-1.5">{tab.emoji}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Gingham Outer Frame + Grid-Paper Interior (Inspired by Image 2) */}
      <div className="bg-gingham-frame rounded-b-[30px] rounded-tr-[30px] border-[2.5px] border-[#4A3B32] p-3 shadow-[0_7px_0_rgba(74,59,50,0.12)] sm:p-5">
        <div className="bg-grid-paper rounded-[22px] border-2 border-[#4A3B32] p-5 md:p-8">
          {/* CHAPTER 1: EXPERIENCE */}
          {chapter === 'experience' && (
            <div className="space-y-6 animate-pop-in">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-[#4A3B32]/25 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#3B2F28]">
                    {EXPERIENCE.role} · {EXPERIENCE.company}
                  </h3>
                  <p className="text-sm font-semibold text-[#6F5E54]">
                    📍 {EXPERIENCE.location} · 🗓️ {EXPERIENCE.period}
                  </p>
                </div>
                <span className="rounded-full bg-[#FDE68A] px-3.5 py-1 font-display text-xs font-bold text-[#3B2F28]">
                  🏆 Champion of the Month & Project of the Quarter
                </span>
              </div>

              <div className="space-y-6">
                {/* Interactive Architecture Spotlight for FinSight */}
                <div className="story-card bg-[#FFFDF7] p-5 md:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-[#CFE3C3] px-3 py-0.5 font-mono-code text-[11px] font-bold text-[#3B2F28]">
                        ARCHITECTURE SPOTLIGHT · FINSIGHT
                      </span>
                      <h4 className="mt-1.5 font-display text-lg font-bold text-[#3B2F28]">
                        How FinSight Works Under the Hood
                      </h4>
                    </div>
                    <span className="rounded-full bg-[#FFF7D6] px-3 py-1 font-display text-xs font-bold text-[#3B2F28]">
                      {ARCH_SPOTLIGHT[archTab].badge}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {(Object.keys(ARCH_SPOTLIGHT) as ArchTab[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setArchTab(key)}
                        className={`cursor-pointer rounded-full border-2 px-3.5 py-1 font-display text-xs font-semibold transition ${
                          archTab === key
                            ? 'border-[#4A3B32] bg-[#FDE68A] text-[#3B2F28]'
                            : 'border-[#4A3B32]/20 bg-[#FAF6EB] text-[#574940] hover:bg-[#FFF7D6]'
                        }`}
                      >
                        {ARCH_SPOTLIGHT[key].label}
                      </button>
                    ))}
                  </div>

                  {/* Visual Request Flow */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {ARCH_SPOTLIGHT[archTab].flow.map((node, i, arr) => (
                      <React.Fragment key={node}>
                        <span className="rounded-xl border border-[#4A3B32] bg-[#FAF6EB] px-3 py-1.5 font-mono-code text-xs font-semibold text-[#3B2F28]">
                          {node}
                        </span>
                        {i < arr.length - 1 && (
                          <span className="font-bold text-[#6F5E54]">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#574940]">
                    {ARCH_SPOTLIGHT[archTab].summary}
                  </p>
                </div>

                {EXPERIENCE.projects.map((proj, idx) => (
                  <article
                    key={proj.id}
                    className={`story-card washi-tape ${
                      idx === 1 ? 'washi-tape-blue' : idx === 2 ? 'washi-tape-yellow' : ''
                    } ${CARD_SURFACE[proj.color]} p-5 md:p-6`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="font-display text-xl font-bold text-[#3B2F28]">
                          {proj.name} —{' '}
                          <span className="font-semibold text-[#574940]">{proj.subtitle}</span>
                        </h4>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {proj.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-[#FFFDF7] px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[#4A3B32]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <span className="rounded-full bg-[#FFFDF7] px-3 py-1 font-display text-xs font-bold text-[#3B2F28]">
                        {proj.impactBadge}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#4A3B32]">
                      {proj.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 text-xs">🌷</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 inline-block rotate-[-0.6deg] rounded-xl bg-[#FFF6CC] px-3.5 py-2 font-hand text-base text-[#3B2F28]">
                      📝 <strong>Story note:</strong> {proj.storyNote}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* CHAPTER 2: PROJECTS */}
          {chapter === 'projects' && (
            <div className="space-y-6 animate-pop-in">
              <div className="border-b-2 border-dashed border-[#4A3B32]/25 pb-4">
                <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#3B2F28]">
                  <Code2 size={24} /> Personal Workshop & Side Projects
                </h3>
                <p className="text-sm text-[#6F5E54]">
                  Independent builds exploring async scraping, full-stack discovery, and deep-learning APIs.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {PERSONAL_PROJECTS.map((proj, idx) => (
                  <article
                    key={proj.id}
                    className={`story-card washi-tape ${
                      idx === 1 ? 'washi-tape-blue' : idx === 2 ? 'washi-tape-yellow' : ''
                    } ${CARD_SURFACE[proj.color]} flex flex-col justify-between p-5`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFFDF7] text-2xl">
                          {proj.sticker}
                        </span>
                        <FlowerSvg size={28} color="#FDE68A" />
                      </div>

                      <h4 className="mt-3 font-display text-xl font-bold text-[#3B2F28]">
                        {proj.name}
                      </h4>
                      <p className="mt-1 text-xs font-semibold text-[#6F5E54]">{proj.tagline}</p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {proj.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-[#FFFDF7] px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[#4A3B32]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#4A3B32]">
                        {proj.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="mt-0.5 text-xs">🌼</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 rounded-xl bg-[#FFFDF7] px-3 py-2 font-hand text-sm text-[#574940]">
                      💭 {proj.storyNote}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* CHAPTER 3: SKILLS SPELLBOOK */}
          {chapter === 'skills' && (
            <div className="space-y-6 animate-pop-in">
              <div className="border-b-2 border-dashed border-[#4A3B32]/25 pb-4">
                <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#3B2F28]">
                  <Layers size={24} /> Kavitha’s Technical Spellbook
                </h3>
                <p className="text-sm text-[#6F5E54]">
                  Tools, frameworks, and data layers used to ship reliable production software.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className={`story-card ${CARD_SURFACE[group.color]} p-5`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{group.emoji}</span>
                      <h4 className="font-display text-lg font-bold text-[#3B2F28]">
                        {group.category}
                      </h4>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#FFFDF7] px-3 py-1 text-xs font-bold text-[#3B2F28]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CHAPTER 4: ORIGIN & EDUCATION (with 3-Panel Duck Comic Strip from Image 3!) */}
          {chapter === 'origin' && (
            <div className="space-y-6 animate-pop-in">
              <div className="border-b-2 border-dashed border-[#4A3B32]/25 pb-4">
                <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-[#3B2F28]">
                  <GraduationCap size={24} /> Origin Story, Education & Achievements
                </h3>
              </div>

              {/* 3-Panel Comic Strip (Inspired by Image 3) */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rotate-[-1deg] rounded-2xl border-2 border-[#4A3B32] bg-[#D6ECFF] p-4">
                  <div className="font-mono-code text-[11px] font-bold text-[#4A3B32]">
                    PANEL 01 · 2020–2024
                  </div>
                  <div className="my-2 text-3xl">🥚 ➔ 🐥</div>
                  <p className="font-hand text-base text-[#3B2F28]">
                    Hatched at Bangalore Institute of Technology, diving deep into algorithms, databases, and ML (9.36 CGPA!).
                  </p>
                </div>

                <div className="rotate-[0.8deg] rounded-2xl border-2 border-[#4A3B32] bg-[#FFF8DB] p-4">
                  <div className="font-mono-code text-[11px] font-bold text-[#4A3B32]">
                    PANEL 02 · AUG 2024
                  </div>
                  <div className="my-2 text-3xl">🦆 💻 ⚡</div>
                  <p className="font-hand text-base text-[#3B2F28]">
                    Joined Tata Technologies as a Solution Developer & became the sole architect of FinSight!
                  </p>
                </div>

                <div className="rotate-[-0.6deg] rounded-2xl border-2 border-[#4A3B32] bg-[#C5DE9D] p-4">
                  <div className="font-mono-code text-[11px] font-bold text-[#4A3B32]">
                    PANEL 03 · TODAY
                  </div>
                  <div className="my-2 text-3xl">🍞 🏆 🌷</div>
                  <p className="font-hand text-base text-[#3B2F28]">
                    Shipping async FastAPI backends, RAG insights, and crafting cozy web worlds!
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="story-card washi-tape bg-[#F2F8EE] p-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7] px-3 py-0.5 text-xs font-bold">
                    🎓 EDUCATION
                  </div>
                  <h4 className="mt-3 font-display text-xl font-bold text-[#3B2F28]">
                    {EDUCATION.degree}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-[#574940]">{EDUCATION.school}</p>
                  <p className="mt-1 text-xs font-semibold text-[#6F5E54]">{EDUCATION.period}</p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#FDE68A] px-4 py-2 font-display text-lg font-bold">
                    ⭐ CGPA: {EDUCATION.cgpa}
                  </div>
                </div>

                <div className="story-card washi-tape washi-tape-blue bg-[#FFF3F6] p-6">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF7] px-3 py-0.5 text-xs font-bold">
                    <Award size={13} /> CERTIFICATIONS & AWARDS
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#3B2F28]">
                    {CERTIFICATIONS.map((cert) => (
                      <li
                        key={cert}
                        className="flex items-start gap-2.5 rounded-xl bg-[#FFFDF7] p-3"
                      >
                        <Sparkles size={16} className="mt-0.5 shrink-0 text-[#D97706]" />
                        <span className="font-semibold">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
