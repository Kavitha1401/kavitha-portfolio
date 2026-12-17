import React, { useState } from 'react';
import { BookOpen, Briefcase, Gamepad2, Github, Home, Linkedin, Mail, Moon, Phone, Sun, Sunrise } from 'lucide-react';
import { LittleWorld, SkyMood, ViewMode } from './components/LittleWorld';
import { Storybook } from './components/Storybook';
import { DuckGame } from './components/DuckGame';
import { RecruiterView } from './components/RecruiterView';
import { PROFILE } from './data/portfolioData';

export function App() {
  const [view, setView] = useState<ViewMode>('world');
  const [skyMood, setSkyMood] = useState<SkyMood>('day');

  const navItems: { id: ViewMode; label: string; icon: React.ReactNode; activeBg: string }[] = [
    {
      id: 'world',
      label: 'My Little World',
      icon: <Home size={16} />,
      activeBg: 'bg-[#BAE0FF]',
    },
    {
      id: 'storybook',
      label: 'My Storybook',
      icon: <BookOpen size={16} />,
      activeBg: 'bg-[#FFB5C8]',
    },
    {
      id: 'game',
      label: "Duck's Adventure",
      icon: <Gamepad2 size={16} />,
      activeBg: 'bg-[#FDE68A]',
    },
    {
      id: 'recruiter',
      label: 'For Recruiters',
      icon: <Briefcase size={16} />,
      activeBg: 'bg-[#CFE3C3]',
    },
  ];

  const handleNavigate = (nextView: ViewMode) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] flex flex-col">
      {/* Top Pill Navigation */}
      <header className="no-print sticky top-0 z-40 border-b-2 border-[#4A3B32]/15 bg-[#FFFDF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => handleNavigate('world')}
            className="flex cursor-pointer items-center gap-2.5 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#4A3B32] bg-[#FFF6CC] shadow-[2px_2px_0_#4A3B32]">
              <img
                src="/images/duck-mascot.jpg"
                alt="Kavi the Duck"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="font-display text-lg font-bold leading-none text-[#3D312A]">
                {PROFILE.shortName}’s Little World
              </div>
              <div className="font-hand text-xs text-[#6E5D53]">
                Backend & Full Stack Engineer
              </div>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {/* Sky Mood Switcher */}
            {view === 'world' && (
              <div className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#4A3B32]/25 bg-[#FAF5E8] p-1">
                {(
                  [
                    { id: 'day', icon: <Sun size={13} />, label: 'Day' },
                    { id: 'sunset', icon: <Sunrise size={13} />, label: 'Sunset' },
                    { id: 'night', icon: <Moon size={13} />, label: 'Night' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSkyMood(m.id)}
                    title={`Switch sky to ${m.label}`}
                    className={`cursor-pointer rounded-full p-1.5 transition ${
                      skyMood === m.id
                        ? 'bg-[#FFFDF7] text-[#3B2F28] shadow-sm'
                        : 'text-[#6F5E54] hover:text-[#3B2F28]'
                    }`}
                  >
                    {m.icon}
                  </button>
                ))}
              </div>
            )}

            <nav className="flex flex-wrap items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-xs font-medium transition sm:text-sm ${
                      isActive
                        ? `${item.activeBg} border-2 border-[#4A3B32] shadow-[0_2px_0_rgba(74,59,50,0.16)] text-[#3B2F28]`
                        : 'border-2 border-transparent text-[#574940] hover:bg-[#FAF5E8] hover:text-[#3B2F28]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main key={view} className="animate-page-enter mx-auto w-full max-w-6xl flex-1 px-4 pt-6">
        {view === 'world' && <LittleWorld onNavigate={handleNavigate} skyMood={skyMood} />}
        {view === 'storybook' && <Storybook />}
        {view === 'game' && <DuckGame />}
        {view === 'recruiter' && <RecruiterView />}
      </main>

      {/* Cozy Footer */}
      <footer className="no-print border-t-[2.5px] border-[#4A3B32] bg-[#FFFDF7] py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-xs font-semibold text-[#574940]">
          <div className="flex items-center gap-2">
            <span>🦆</span>
            <span>
              {PROFILE.name} · {PROFILE.location} · Built with Python/FastAPI spirit & React
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#3D312A] hover:underline"
            >
              <Github size={13} /> GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#3D312A] hover:underline"
            >
              <Linkedin size={13} /> LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 text-[#3D312A] hover:underline"
            >
              <Mail size={13} /> {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="inline-flex items-center gap-1 text-[#3D312A] hover:underline"
            >
              <Phone size={13} /> {PROFILE.phone}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
