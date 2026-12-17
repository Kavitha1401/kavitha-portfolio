import React, { useEffect, useState } from 'react';
import { Eye, RotateCcw, Sparkles, Trophy, Volume2, VolumeX } from 'lucide-react';
import { DUCK_FACTS, DuckFact } from '../data/portfolioData';

interface CardItem {
  uid: number;
  pairId: number;
  emoji: string;
  label: string;
  bg: string;
  flipped: boolean;
  matched: boolean;
}

const CARD_THEMES = [
  { emoji: '🦆', label: 'Kavi', bg: 'bg-[#FFF7D6]' },
  { emoji: '🍞', label: 'Toast', bg: 'bg-[#FFE8EF]' },
  { emoji: '🌷', label: 'Tulip', bg: 'bg-[#F2F8EE]' },
  { emoji: '🍄', label: 'Mushroom', bg: 'bg-[#FFF3F6]' },
  { emoji: '🏡', label: 'Cottage', bg: 'bg-[#EBF6FF]' },
  { emoji: '🪷', label: 'Lilypad', bg: 'bg-[#CFE3C3]' },
  { emoji: '☕', label: 'Cocoa', bg: 'bg-[#FFF5EC]' },
  { emoji: '⭐', label: 'Star', bg: 'bg-[#FFFBEB]' },
];

function createDeck(): CardItem[] {
  const doubled = [...CARD_THEMES, ...CARD_THEMES].map((t, idx) => ({
    uid: idx,
    pairId: idx % CARD_THEMES.length,
    emoji: t.emoji,
    label: t.label,
    bg: t.bg,
    flipped: false,
    matched: false,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

function playTone(freq: number, dur = 0.11, type: OscillatorType = 'sine', enabled = true) {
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
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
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
  const [cards, setCards] = useState<CardItem[]>(() => createDeck());
  const [selected, setSelected] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const [moves, setMoves] = useState(0);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('kavitha_memory_best') || 0);
    } catch {
      return 0;
    }
  });
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [latestFact, setLatestFact] = useState<DuckFact | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [duckBubble, setDuckBubble] = useState(
    'Flip any two cards to find matching pairs — every match unlocks a fun fact!'
  );

  const matchedPairs = cards.filter((c) => c.matched).length / 2;
  const allWon = matchedPairs === CARD_THEMES.length;

  useEffect(() => {
    if (allWon) {
      playTone(784, 0.16, 'triangle', soundOn);
      const t = window.setTimeout(() => playTone(988, 0.24, 'triangle', soundOn), 130);
      setDuckBubble(`Quack! You matched all 8 pairs in ${moves} moves!`);
      return () => window.clearTimeout(t);
    }
  }, [allWon, moves, soundOn]);

  const handleFlip = (uid: number) => {
    if (locked) return;
    const target = cards.find((c) => c.uid === uid);
    if (!target || target.flipped || target.matched) return;

    playTone(460, 0.07, 'sine', soundOn);
    const nextCards = cards.map((c) => (c.uid === uid ? { ...c, flipped: true } : c));
    setCards(nextCards);

    const nextSelected = [...selected, uid];
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const [firstUid, secondUid] = nextSelected;
      const first = nextCards.find((c) => c.uid === firstUid)!;
      const second = nextCards.find((c) => c.uid === secondUid)!;

      if (first.pairId === second.pairId) {
        const nextStreak = streak + 1;
        const pts = 20 * nextStreak;
        const nextScore = score + pts;
        setStreak(nextStreak);
        setScore(nextScore);

        setBestScore((prev) => {
          const best = Math.max(prev, nextScore);
          try {
            localStorage.setItem('kavitha_memory_best', String(best));
          } catch {
            // ignore
          }
          return best;
        });

        playTone(660, 0.14, 'triangle', soundOn);

        const fact = DUCK_FACTS[first.pairId % DUCK_FACTS.length];
        setLatestFact(fact);
        setUnlockedIds((prev) => (prev.includes(fact.id) ? prev : [...prev, fact.id]));
        setDuckBubble(
          nextStreak > 1
            ? `Matched ${first.label}! ${nextStreak}x streak (+${pts} pts)!`
            : `Nice match! Unlocked "${fact.title}"!`
        );

        window.setTimeout(() => {
          setCards((curr) =>
            curr.map((c) =>
              c.uid === firstUid || c.uid === secondUid ? { ...c, matched: true } : c
            )
          );
          setSelected([]);
          setLocked(false);
        }, 320);
      } else {
        setStreak(0);
        setDuckBubble('Not a match — keep flipping!');
        window.setTimeout(() => {
          setCards((curr) =>
            curr.map((c) =>
              c.uid === firstUid || c.uid === secondUid ? { ...c, flipped: false } : c
            )
          );
          setSelected([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  const resetGame = () => {
    setCards(createDeck());
    setSelected([]);
    setLocked(false);
    setMoves(0);
    setStreak(0);
    setScore(0);
    setUnlockedIds([]);
    setLatestFact(null);
    setDuckBubble('Fresh board! Flip two cards to find a match.');
  };

  const revealAllFacts = () => {
    setUnlockedIds(DUCK_FACTS.map((f) => f.id));
    setDuckBubble('All 8 fun facts unlocked below!');
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-14">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#4A3B32] bg-[#FFF8DB] p-5 shadow-[0_5px_0_rgba(74,59,50,0.1)]">
        <div className="flex items-center gap-4">
          <img
            src="/images/duck-mascot.jpg"
            alt="Kavi the Duck"
            className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#4A3B32] object-cover"
          />
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B2F28]">
              Kavi’s Cozy Memory Match
            </h2>
            <p className="mt-0.5 font-hand text-base text-[#574940]">{duckBubble}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#4A3B32] bg-[#FFFDF7] px-3 py-1 font-display text-xs font-bold">
            Pairs: {matchedPairs}/8 · Moves: {moves}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#4A3B32] bg-[#FDE68A] px-3 py-1 font-display text-xs font-bold">
            <Trophy size={13} /> Score: {score} (Best: {bestScore})
          </span>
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
            onClick={revealAllFacts}
            className="pill-btn bg-[#CFE3C3] px-3 py-1.5 text-xs"
          >
            <Eye size={14} /> Reveal Facts
          </button>
          <button
            type="button"
            onClick={resetGame}
            className="pill-btn bg-[#FFE8EF] px-3 py-1.5 text-xs"
          >
            <RotateCcw size={14} /> New Game
          </button>
        </div>
      </div>

      {/* 4x4 Cozy Card Grid */}
      <div className="bg-grid-paper rounded-[28px] border-2 border-[#4A3B32] p-5 shadow-[0_6px_0_rgba(74,59,50,0.1)] md:p-7">
        <div className="mx-auto grid max-w-2xl grid-cols-4 gap-3 sm:gap-4">
          {cards.map((card) => {
            const isOpen = card.flipped || card.matched;
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleFlip(card.uid)}
                className={`group flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-[#4A3B32] transition-all duration-200 select-none ${
                  card.matched
                    ? `${card.bg} scale-[0.97] opacity-90 ring-2 ring-[#65A30D]`
                    : isOpen
                      ? `${card.bg} -translate-y-0.5 shadow-[0_4px_0_rgba(74,59,50,0.14)]`
                      : 'bg-[#FFFDF7] shadow-[0_4px_0_rgba(74,59,50,0.14)] hover:-translate-y-1 hover:bg-[#FFF7D6]'
                }`}
              >
                {isOpen ? (
                  <>
                    <span className="text-3xl sm:text-4xl">{card.emoji}</span>
                    <span className="mt-1 font-display text-xs font-bold text-[#3B2F28]">
                      {card.label}
                    </span>
                  </>
                ) : (
                  <span className="font-display text-xl font-bold text-[#4A3B32]/40">?</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Latest Discovery Toast */}
      {latestFact && (
        <div className="animate-pop-in rounded-2xl border-2 border-[#4A3B32] bg-[#FFF3F6] p-4 shadow-[0_4px_0_rgba(74,59,50,0.1)]">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[#3B2F28]">
            <Sparkles size={18} className="text-[#D97706]" />
            <span>
              {latestFact.icon} {latestFact.title}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#4A3B32]">{latestFact.fact}</p>
        </div>
      )}

      {/* Unlocked Fun Facts Grid */}
      <div>
        <h3 className="mb-3 font-display text-xl font-bold text-[#3B2F28]">
          Unlocked Facts About Kavitha ({unlockedIds.length}/{DUCK_FACTS.length})
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DUCK_FACTS.map((fact) => {
            const unlocked = unlockedIds.includes(fact.id);
            return (
              <div
                key={fact.id}
                className={`rounded-2xl border-2 border-[#4A3B32] p-4 transition ${
                  unlocked
                    ? 'bg-[#FFFDF7] shadow-[0_4px_0_rgba(74,59,50,0.1)]'
                    : 'border-dashed bg-[#F3EFE4]/70 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{unlocked ? fact.icon : '🔒'}</span>
                  <span className="rounded-full bg-[#FDE68A]/70 px-2 py-0.5 text-[10px] font-bold">
                    {fact.category}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-base font-bold text-[#3B2F28]">
                  {unlocked ? fact.title : 'Match a pair to unlock'}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#574940]">
                  {unlocked
                    ? fact.fact
                    : 'Flip matching cards above to discover this fun fact!'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
