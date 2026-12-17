import React, { useEffect, useRef, useState } from 'react';
import { Eye, Heart, Play, RotateCcw, Sparkles, Trophy, Volume2, VolumeX } from 'lucide-react';
import { DUCK_FACTS, DuckFact } from '../data/portfolioData';

type ItemKind = 'toast' | 'star' | 'berry' | 'boot';

interface FallingItem {
  id: number;
  x: number;
  y: number;
  vy: number;
  kind: ItemKind;
  rot: number;
  vRot: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}

function playChime(freq: number, dur = 0.1, type: OscillatorType = 'sine', enabled = true) {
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
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerXRef = useRef<number | null>(null);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const soundRef = useRef(true);

  const [gameState, setGameState] = useState<'ready' | 'playing' | 'gameover'>('ready');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [lives, setLives] = useState(3);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('kavitha_catcher_best') || 0);
    } catch {
      return 0;
    }
  });
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [latestFact, setLatestFact] = useState<DuckFact | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 760;
    const H = 380;
    const GROUND_Y = 324;

    const duck = {
      x: W / 2 - 28,
      y: GROUND_Y - 48,
      w: 56,
      h: 48,
      facing: 1,
      invuln: 0,
    };

    const items: FallingItem[] = [];
    const popups: FloatingText[] = [];
    const particles: Particle[] = [];

    let nextId = 1;
    let spawnTimer = 0.4; // seconds
    let localScore = 0;
    let localCombo = 1;
    let localLives = 3;
    let factCursor = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let animId = 0;

    const spawnBurst = (x: number, y: number, color: string, count = 12) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
        const spd = 70 + Math.random() * 130;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 45,
          color,
          size: 3 + Math.random() * 3,
          life: 1,
        });
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) {
        keysRef.current.left = true;
        pointerXRef.current = null;
      }
      if (['ArrowRight', 'd', 'D'].includes(e.key)) {
        keysRef.current.right = true;
        pointerXRef.current = null;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) keysRef.current.left = false;
      if (['ArrowRight', 'd', 'D'].includes(e.key)) keysRef.current.right = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const drawCloud = (cx: number, cy: number, s: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s, s);
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.arc(18, -6, 21, 0, Math.PI * 2);
      ctx.arc(38, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawDuck = () => {
      ctx.save();
      ctx.translate(duck.x + duck.w / 2, duck.y + duck.h / 2);
      ctx.scale(duck.facing, 1);

      if (duck.invuln > 0 && Math.floor(duck.invuln * 14) % 2 === 0) {
        ctx.globalAlpha = 0.5;
      }

      // Basket / Plate held by Kavi
      ctx.fillStyle = '#FDE68A';
      ctx.strokeStyle = '#4A3B32';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-22, -24, 44, 10, 5);
      ctx.fill();
      ctx.stroke();

      // Feet
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-7, 16);
      ctx.lineTo(-9, 23);
      ctx.moveTo(7, 16);
      ctx.lineTo(9, 23);
      ctx.stroke();

      // Body
      ctx.fillStyle = '#FFFDF7';
      ctx.strokeStyle = '#4A3B32';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, 6, 20, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Head
      ctx.beginPath();
      ctx.arc(5, -9, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rosy cheek
      ctx.fillStyle = 'rgba(255, 181, 200, 0.85)';
      ctx.beginPath();
      ctx.ellipse(3, -5, 3.6, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glasses
      ctx.strokeStyle = '#3B2F28';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(9, -10, 4.6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#3B2F28';
      ctx.beginPath();
      ctx.arc(10, -10, 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Beak
      ctx.fillStyle = '#FBBF24';
      ctx.strokeStyle = '#4A3B32';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(18, -6, 6, 3.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    };

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (duck.invuln > 0) duck.invuln = Math.max(0, duck.invuln - dt);

      // Frame-rate-independent movement
      if (pointerXRef.current !== null) {
        const targetX = pointerXRef.current - duck.w / 2;
        const dx = targetX - duck.x;
        if (Math.abs(dx) > 1.5) {
          duck.facing = dx > 0 ? 1 : -1;
          duck.x += dx * (1 - Math.exp(-14 * dt));
        }
      } else {
        if (keysRef.current.left) {
          duck.x -= 420 * dt;
          duck.facing = -1;
        }
        if (keysRef.current.right) {
          duck.x += 420 * dt;
          duck.facing = 1;
        }
      }

      if (duck.x < 10) duck.x = 10;
      if (duck.x > W - duck.w - 10) duck.x = W - duck.w - 10;

      // Active gameplay spawning & collisions (in pixels/sec)
      if (gameState === 'playing') {
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          const speedBoost = Math.min(localScore * 0.12, 70);
          spawnTimer = Math.max(0.72, 1.15 - localScore * 0.0008);

          const roll = Math.random();
          let kind: ItemKind = 'toast';
          if (roll > 0.78) kind = 'boot';
          else if (roll > 0.62) kind = 'star';
          else if (roll > 0.5) kind = 'berry';

          items.push({
            id: nextId++,
            x: 38 + Math.random() * (W - 76),
            y: -26,
            vy: 115 + Math.random() * 40 + speedBoost,
            kind,
            rot: 0,
            vRot: (Math.random() - 0.5) * 1.4,
          });
        }

        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i];
          it.y += it.vy * dt;
          it.rot += it.vRot * dt;

          // Catch check
          const caught =
            it.y + 18 >= duck.y - 6 &&
            it.y - 18 <= duck.y + duck.h &&
            it.x + 18 >= duck.x &&
            it.x - 18 <= duck.x + duck.w;

          if (caught) {
            if (it.kind === 'boot') {
              if (duck.invuln <= 0) {
                duck.invuln = 0.9;
                localCombo = 1;
                localLives -= 1;
                setCombo(1);
                setLives(localLives);
                popups.push({
                  x: it.x,
                  y: duck.y - 14,
                  text: 'Muddy Boot! -1 ❤️',
                  color: '#E11D48',
                  life: 1,
                });
                spawnBurst(it.x, it.y, '#FFB5C8', 10);
                playChime(210, 0.18, 'sawtooth', soundRef.current);

                if (localLives <= 0) {
                  setGameState('gameover');
                }
              }
            } else {
              const base = it.kind === 'star' ? 30 : it.kind === 'berry' ? 15 : 10;
              const pts = base * localCombo;
              localScore += pts;
              localCombo = Math.min(localCombo + 1, 5);
              setScore(localScore);
              setCombo(localCombo);

              setBestScore((prev) => {
                const best = Math.max(prev, localScore);
                try {
                  localStorage.setItem('kavitha_catcher_best', String(best));
                } catch {
                  // ignore
                }
                return best;
              });

              if (it.kind === 'berry' && localLives < 3) {
                localLives += 1;
                setLives(localLives);
                popups.push({
                  x: it.x,
                  y: duck.y - 18,
                  text: `+${pts} & +1 ❤️`,
                  color: '#15803D',
                  life: 1,
                });
              } else {
                popups.push({
                  x: it.x,
                  y: duck.y - 14,
                  text: localCombo > 2 ? `+${pts} (x${localCombo}!)` : `+${pts}`,
                  color: '#3B2F28',
                  life: 1,
                });
              }

              if (it.kind === 'star') {
                const fact = DUCK_FACTS[factCursor % DUCK_FACTS.length];
                factCursor += 1;
                setLatestFact(fact);
                setUnlockedIds((prev) => (prev.includes(fact.id) ? prev : [...prev, fact.id]));
                playChime(784, 0.15, 'triangle', soundRef.current);
              } else {
                playChime(560 + localCombo * 40, 0.1, 'sine', soundRef.current);
              }

              spawnBurst(it.x, it.y, it.kind === 'star' ? '#FDE68A' : '#FFB5C8', 12);
            }

            items.splice(i, 1);
            continue;
          }

          if (it.y > H + 30) {
            items.splice(i, 1);
          }
        }
      }

      // Draw Sky
      ctx.fillStyle = '#D6ECFF';
      ctx.fillRect(0, 0, W, H);

      // Sun
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.arc(680, 56, 26, 0, Math.PI * 2);
      ctx.fill();

      // Clouds
      drawCloud(70 + Math.sin(elapsed * 0.9) * 14, 52, 0.9);
      drawCloud(320 + Math.cos(elapsed * 0.7) * 16, 42, 0.8);
      drawCloud(530 + Math.sin(elapsed * 1.0) * 10, 68, 0.75);

      // Distant Hills
      ctx.fillStyle = '#B6D286';
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.quadraticCurveTo(200, GROUND_Y - 48, 400, GROUND_Y - 12);
      ctx.quadraticCurveTo(580, GROUND_Y - 52, W, GROUND_Y - 15);
      ctx.lineTo(W, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      // Meadow Grass
      ctx.fillStyle = '#C5DE9D';
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.strokeStyle = '#4A3B32';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(W, GROUND_Y);
      ctx.stroke();

      // Draw Falling Items
      items.forEach((it) => {
        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);
        ctx.fillStyle =
          it.kind === 'boot'
            ? '#FFE8EF'
            : it.kind === 'star'
              ? '#FFF7D6'
              : it.kind === 'berry'
                ? '#FFF3F6'
                : '#FFFDF7';
        ctx.strokeStyle = '#4A3B32';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = '21px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const glyph =
          it.kind === 'toast'
            ? '🍞'
            : it.kind === 'star'
              ? '⭐'
              : it.kind === 'berry'
                ? '🍓'
                : '🥾';
        ctx.fillText(glyph, 0, 1);
        ctx.restore();
      });

      // Draw Duck
      drawDuck();

      // Draw Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 240 * dt;
        p.life -= 1.8 * dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Draw Floating Popups
      for (let i = popups.length - 1; i >= 0; i--) {
        const pop = popups[i];
        pop.y -= 48 * dt;
        pop.life -= 1.2 * dt;
        if (pop.life <= 0) {
          popups.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = pop.life;
        ctx.fillStyle = pop.color;
        ctx.font = 'bold 14px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, runId]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    pointerXRef.current = (e.clientX - rect.left) * scaleX;
  };

  const startNewGame = () => {
    setScore(0);
    setCombo(1);
    setLives(3);
    setRunId((r) => r + 1);
    setGameState('playing');
  };

  const revealAllFacts = () => {
    setUnlockedIds(DUCK_FACTS.map((f) => f.id));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-14">
      {/* Arcade Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#4A3B32] bg-[#FFF8DB] p-5 shadow-[0_5px_0_rgba(74,59,50,0.1)]">
        <div className="flex items-center gap-4">
          <img
            src="/images/duck-mascot.jpg"
            alt="Kavi the Duck"
            className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#4A3B32] object-cover"
          />
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B2F28]">
              Kavi’s Toast Catcher
            </h2>
            <p className="mt-0.5 font-hand text-base text-[#574940]">
              Slide with your mouse, finger, or arrow keys! Catch 🍞 ⭐ 🍓 and dodge muddy boots 🥾!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#4A3B32] bg-[#FFE8EF] px-3 py-1 font-display text-xs font-bold">
            {Array.from({ length: 3 }).map((_, idx) => (
              <Heart
                key={idx}
                size={13}
                className={idx < lives ? 'fill-[#E11D48] text-[#E11D48]' : 'text-[#4A3B32]/30'}
              />
            ))}
          </span>
          <span className="rounded-full border border-[#4A3B32] bg-[#FFFDF7] px-3 py-1 font-display text-xs font-bold">
            Score: {score} {combo > 1 ? `(x${combo})` : ''}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#4A3B32] bg-[#FDE68A] px-3 py-1 font-display text-xs font-bold">
            <Trophy size={13} /> Best: {bestScore}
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
        </div>
      </div>

      {/* Canvas Stage */}
      <div className="story-card relative overflow-hidden bg-[#D6ECFF] p-3 md:p-4">
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={760}
            height={380}
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerMove}
            className="w-full touch-none rounded-2xl border-2 border-[#4A3B32] bg-[#D6ECFF]"
          />

          {/* Ready / Game Over Overlay */}
          {gameState !== 'playing' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-[#3B2F28]/35 p-6 text-center backdrop-blur-[2px]">
              <div className="animate-pop-in max-w-sm rounded-3xl border-2 border-[#4A3B32] bg-[#FFFDF7] p-6 shadow-[0_6px_0_#4A3B32]">
                <div className="text-4xl">{gameState === 'gameover' ? '🥾' : '🍞'}</div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#3B2F28]">
                  {gameState === 'gameover' ? `Great Run! Score: ${score}` : 'Ready to Catch Toast?'}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#574940]">
                  {gameState === 'gameover'
                    ? `Best Score: ${bestScore}. Catching ⭐ Stars unlocks fun facts below!`
                    : 'Move Kavi left & right with your mouse, finger, or ← → keys. Catch 🍞 ⭐ 🍓 and dodge 🥾!'}
                </p>
                <button
                  type="button"
                  onClick={startNewGame}
                  className="pill-btn mt-4 bg-[#FFB5C8] px-6 py-2.5 text-sm font-bold hover:bg-[#ffa3bb]"
                >
                  {gameState === 'gameover' ? <RotateCcw size={16} /> : <Play size={16} className="fill-current" />}
                  {gameState === 'gameover' ? 'Play Again' : 'Start Game'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Latest Star Discovery */}
      {latestFact && (
        <div className="animate-pop-in rounded-2xl border-2 border-[#4A3B32] bg-[#FFF3F6] p-4 shadow-[0_4px_0_rgba(74,59,50,0.1)]">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[#3B2F28]">
            <Sparkles size={18} className="text-[#D97706]" />
            <span>
              {latestFact.icon} Star Unlocked: {latestFact.title}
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
                  {unlocked ? fact.title : 'Catch a ⭐ Star'}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#574940]">
                  {unlocked
                    ? fact.fact
                    : 'Catch falling golden stars in Toast Catcher to unlock this fact!'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
