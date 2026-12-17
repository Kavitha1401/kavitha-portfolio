import React, { useState } from 'react';
import { Check, Copy, FileDown, Github, Linkedin, Mail, MapPin, Phone, Printer } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PERSONAL_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';

export const RecruiterView: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mx-auto max-w-4xl pb-14">
      {/* Action Bar */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[2.5px] border-[#4A3B32] bg-[#CFE3C3] px-5 py-3.5 shadow-[4px_4px_0_rgba(74,59,50,0.14)]">
        <div>
          <h2 className="font-display text-lg font-bold text-[#3D312A]">
            💼 Recruiter Quick-View (1-Page Executive Summary)
          </h2>
          <p className="text-xs font-semibold text-[#4A3B32]/80">
            Everything you need to evaluate B Kavitha in under 30 seconds.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="pill-btn bg-[#FFFDF7] text-xs"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Email Copied!' : 'Copy Email'}
          </button>
          <a
            href="/B_Kavitha_Resume.pdf"
            download="B_Kavitha_Resume.pdf"
            className="pill-btn bg-[#FFB5C8] text-xs no-underline"
          >
            <FileDown size={14} /> Download Resume
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="pill-btn bg-[#FDE68A] text-xs"
          >
            <Printer size={14} /> Print
          </button>
        </div>
      </div>

      {/* Clean Resume Sheet */}
      <div className="rounded-[26px] border-[3px] border-[#4A3B32] bg-[#FFFDF7] p-6 shadow-[6px_7px_0_rgba(74,59,50,0.14)] md:p-10">
        {/* Header */}
        <header className="border-b-2 border-[#4A3B32]/20 pb-5">
          <h1 className="font-display text-3xl font-bold text-[#3D312A]">
            {PROFILE.name}
          </h1>
          <p className="mt-1 font-display text-lg font-semibold text-[#7A5B47]">
            {PROFILE.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold text-[#574940]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} /> {PROFILE.location}
            </span>
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-1.5 text-[#3D312A] hover:underline"
            >
              <Phone size={14} /> {PROFILE.phone}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-[#3D312A] hover:underline"
            >
              <Mail size={14} /> {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#3D312A] hover:underline"
            >
              <Github size={14} /> GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#3D312A] hover:underline"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-5">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#7A5B47]">
            Summary
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[#3D312A]">{PROFILE.summary}</p>
        </section>

        {/* Key Impact Metrics */}
        <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { num: '2.5+ yrs', label: 'Production Backend' },
            { num: '~40%', label: 'Query Speedup (FinSight)' },
            { num: '~65%', label: 'Less Manual Analysis (RAG)' },
            { num: '200+', label: 'Employees Served (Elite)' },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-xl border-2 border-[#4A3B32] bg-[#FFF8DB] p-3 text-center"
            >
              <div className="font-display text-xl font-bold text-[#3D312A]">{m.num}</div>
              <div className="text-[11px] font-bold text-[#574940]">{m.label}</div>
            </div>
          ))}
        </section>

        {/* Skills */}
        <section className="mt-6">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#7A5B47]">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-sm text-[#3D312A]">
            {SKILL_GROUPS.map((g) => (
              <div key={g.category}>
                <span className="font-bold">{g.category}: </span>
                <span className="text-[#4A3B32]">{g.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#7A5B47]">
              Experience
            </h2>
            <span className="text-xs font-bold text-[#574940]">
              {EXPERIENCE.role} | {EXPERIENCE.company}, {EXPERIENCE.location} ({EXPERIENCE.period})
            </span>
          </div>

          <div className="mt-3 space-y-4">
            {EXPERIENCE.projects.map((proj) => (
              <div key={proj.id} className="rounded-xl border border-[#4A3B32]/25 bg-[#FAF7EE] p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#3D312A]">
                    {proj.name} — {proj.subtitle}
                  </h3>
                  <span className="font-mono-code text-[11px] font-semibold text-[#6E5D53]">
                    {proj.stack.join(' · ')}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#3D312A] sm:text-sm">
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-6">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#7A5B47]">
            Projects
          </h2>
          <div className="mt-2 space-y-3">
            {PERSONAL_PROJECTS.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[#3D312A] sm:text-base">
                    {proj.name}
                  </h3>
                  <span className="font-mono-code text-[11px] font-semibold text-[#6E5D53]">
                    {proj.stack.join(', ')}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#3D312A] sm:text-sm">
                  {proj.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="mt-6 grid gap-4 border-t-2 border-[#4A3B32]/15 pt-5 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#7A5B47]">
              Education
            </h2>
            <p className="mt-1 text-sm font-bold text-[#3D312A]">{EDUCATION.degree}</p>
            <p className="text-xs font-semibold text-[#574940]">
              {EDUCATION.school} ({EDUCATION.period})
            </p>
            <p className="mt-1 text-xs font-bold text-[#3D312A]">CGPA: {EDUCATION.cgpa}</p>
          </div>
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#7A5B47]">
              Certifications & Achievements
            </h2>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-xs font-semibold text-[#3D312A]">
              {CERTIFICATIONS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};
