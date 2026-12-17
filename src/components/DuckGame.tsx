import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Eye,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DUCK_FACTS, DuckFact } from '../data/portfolioData';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface FloatingToast {
  x: number;
  y: number;
  factIndex: number;
  bobPhase: number;
}

interface Obstacle {
  x: number;
  y: number;
  kind: 'bug' | 'snail';
  speed: number;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', enabled = true) {
  if (!enabled) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // ignore audio restrictions
  }
}

export const DuckGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const jumpRequestRef = useRef<boolean>(false);
  const soundRef = useRef<boolean>(true);

  const [soundOn, setSoundOn] = useState(true);
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [latestFact, setLatestFact] = useState<DuckFact | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('kavitha_duck_highscore') || 0);
    } catch {
      return 0;
    }
  });
  const [statusMsg, setStatusMsg] = useState(
    'Hop & Double-Jump to collect buttered toast and unlock all 8 career facts!'
  );
  const [gameKey, setGameKey] = useState(0);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 760;
    const H = 330;
    const GROUND_Y = 264;

    const duck = {
      x: 110,
      y: GROUND_Y - 46,
      vx: 0,
      vy: 0,
      w: 44,
      h: 46,
      jumpsLeft: 2,
      facing: 1,
      invuln: 0,
      wingPhase: 0,
    };

    let worldScroll = 0;
    let nextFactIdx = 0;
    let currentCombo = 1;
    let currentScore = 0;
    let toastTimer = 25;
    let obstacleTimer = 85;
    let speechText = '';
    let speechTimer = 0;

    const toasts: FloatingToast[] = [
      { x: 420, y: GROUND_Y - 72, factIndex: 0, bobPhase: 0 },
      { x: 640, y: GROUND_Y - 125, factIndex: 1, bobPhase: 1.5 },
    ];
    nextFactIdx = 2;

    const obstacles: Obstacle[] = [{ x: 740, y: GROUND_Y - 26, kind: 'bug', speed: 2.6 }];
    const particles: Particle[] = [];

    const spawnParticles = (x: number, y: number, color: string, count = 12) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 1.5 + Math.random() * 3.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 1.2,
          life: 1,
          color,
          size: 3 + Math.random() * 3,
        });
      }
    };

    const triggerJump = () => {
      if (duck.jumpsLeft > 0) {
        const isDouble = duck.jumpsLeft === 1;
        duck.vy = isDouble ? -9.6 : -10.8;
        duck.jumpsLeft -= 1;
        playTone(isDouble ? 580 : 420, 0.12, 'triangle', soundRef.current);
        spawnParticles(
          duck.x + 22,
          duck.y + 40,
          isDouble ? '#FFFDF7' : '#C5DE9D',
          isDouble ? 8 : 5
        );
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) keysRef.current.left = true;
      if (['ArrowRight', 'd', 'D'].includes(e.key)) keysRef.current.right = true;
      if (['ArrowUp', 'w', 'W', ' '].includes(e.key)) {
        if (e.key === ' ') e.preventDefault();
        if (!e.repeat) triggerJump();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) keysRef.current.left = false;
      if (['ArrowRight', 'd', 'D'].includes(e.key)) keysRef.current.right = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let animId = 0;
    let tick = 0;

    const drawCloud = (cx: number, cy: number, scale: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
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
      ctx.translate(duck.x + 22, duck.y + 24);
      ctx.scale(duck.facing, 1);

      if (duck.invuln > 0 && Math.floor(duck.invuln / 4) % 2 === 0) {
        ctx.globalAlpha = 0.55;
      }

      // Feet
      const stride = duck.jumpsLeft === 2 ? Math.sin(tick * 0.45) * 4 : 0;
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-6, 15);
      ctx.lineTo(-7 + stride, 22);
      ctx.moveTo(6, 15);
      ctx.lineTo(7 - stride, 22);
      ctx.stroke();

      // Body
      ctx.fillStyle = '#FFFDF7';
      ctx.strokeStyle = '#4A3B32';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, 5, 19, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Wing (flaps when jumping!)
      const wingTilt = duck.jumpsLeft < 2 ? Math.sin(duck.wingPhase) * 0.5 - 0.5 : 0;
      ctx.save();
      ctx.translate(-4, 4);
      ctx.rotate(wingTilt);
      ctx.fillStyle = '#FFF6E5';
      ctx.beginPath();
      ctx.ellipse(0, 0, 9, 6, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Head
      ctx.fillStyle = '#FFFDF7';
      ctx.beginPath();
      ctx.arc(6, -11, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rosy cheek
      ctx.fillStyle = 'rgba(255, 181, 200, 0.85)';
      ctx.beginPath();
      ctx.ellipse(4, -7, 3.8, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glasses
      ctx.strokeStyle = '#3B2F28';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(10, -12, 4.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#3B2F28';
      ctx.beginPath();
      ctx.arc(11, -12, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Beak
      ctx.fillStyle = '#FBBF24';
      ctx.strokeStyle = '#4A3B32';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(19, -8, 6.5, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    };

    const loop = () => {
      tick += 1;
      worldScroll += 2.2;
      duck.wingPhase += 0.35;
      if (duck.invuln > 0) duck.invuln -= 1;
      if (speechTimer > 0) speechTimer -= 1;

      if (jumpRequestRef.current) {
        jumpRequestRef.current = false;
        triggerJump();
      }

      // Horizontal movement
      if (keysRef.current.left) {
        duck.vx = -4.2;
        duck.facing = -1;
      } else if (keysRef.current.right) {
        duck.vx = 4.2;
        duck.facing = 1;
      } else {
        duck.vx *= 0.8;
      }

      duck.vy += 0.46;
      duck.x += duck.vx;
      duck.y += duck.vy;

      if (duck.x < 18) duck.x = 18;
      if (duck.x > W - duck.w - 18) duck.x = W - duck.w - 18;

      if (duck.y >= GROUND_Y - duck.h) {
        if (duck.vy > 3) {
          spawnParticles(duck.x + 22, GROUND_Y, '#C5DE9D', 4);
        }
        duck.y = GROUND_Y - duck.h;
        duck.vy = 0;
        duck.jumpsLeft = 2;
      }

      // Spawn new toasts continuously
      toastTimer -= 1;
      if (toastTimer <= 0) {
        toastTimer = 85 + Math.floor(Math.random() * 45);
        const fIdx = nextFactIdx % DUCK_FACTS.length;
        nextFactIdx += 1;
        toasts.push({
          x: W + 30,
          y: GROUND_Y - (55 + Math.floor(Math.random() * 95)),
          factIndex: fIdx,
          bobPhase: Math.random() * 4,
        });
      }

      // Spawn obstacles
      obstacleTimer -= 1;
      if (obstacleTimer <= 0) {
        obstacleTimer = 105 + Math.floor(Math.random() * 65);
        const isSnail = Math.random() > 0.6;
        obstacles.push({
          x: W + 30,
          y: isSnail ? GROUND_Y - 92 : GROUND_Y - 26,
          kind: isSnail ? 'snail' : 'bug',
          speed: isSnail ? 2.1 : 2.8,
        });
      }

      // Update toasts & collect
      for (let i = toasts.length - 1; i >= 0; i--) {
        const t = toasts[i];
        t.x -= 2.4;
        const ty = t.y + Math.sin(tick * 0.08 + t.bobPhase) * 6;

        if (
          Math.abs(duck.x + 22 - (t.x + 15)) < 30 &&
          Math.abs(duck.y + 24 - (ty + 15)) < 30
        ) {
          const fact = DUCK_FACTS[t.factIndex];
          const pts = 10 * currentCombo;
          currentScore += pts;
          currentCombo = Math.min(currentCombo + 1, 5);
          setScore(currentScore);
          setCombo(currentCombo);
          setLatestFact(fact);
          setStatusMsg(`+${pts} pts! Unlocked: ${fact.title}`);
          speechText = `${fact.icon} +${pts}!`;
          speechTimer = 55;

          playTone(660, 0.14, 'sine', soundRef.current);
          spawnParticles(t.x + 15, ty + 15, '#FDE68A', 14);
          spawnParticles(t.x + 15, ty + 15, '#FFB5C8', 8);

          setUnlockedIds((prev) => {
            const next = prev.includes(fact.id) ? prev : [...prev, fact.id];
            if (next.length === DUCK_FACTS.length && prev.length < DUCK_FACTS.length) {
              playTone(880, 0.25, 'triangle', soundRef.current);
              spawnParticles(W / 2, H / 2, '#FFB5C8', 24);
              spawnParticles(W / 2, H / 2, '#FDE68A', 24);
            }
            return next;
          });

          setHighScore((prev) => {
            const best = Math.max(prev, currentScore);
            try {
              localStorage.setItem('kavitha_duck_highscore', String(best));
            } catch {
              // ignore
            }
            return best;
          });

          toasts.splice(i, 1);
          continue;
        }
        if (t.x < -50) toasts.splice(i, 1);
      }

      // Update obstacles
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.x -= o.speed;

        if (
          duck.invuln === 0 &&
          Math.abs(duck.x + 22 - (o.x + 14)) < 24 &&
          Math.abs(duck.y + 26 - (o.y + 12)) < 22
        ) {
          duck.invuln = 55;
          duck.vy = -6.5;
          currentCombo = 1;
          setCombo(1);
          speechText = 'Oops! Cache miss!';
          speechTimer = 45;
          setStatusMsg(
            o.kind === 'bug'
              ? 'Bumped a Slow Query bug! Combo reset — double-jump over them!'
              : 'Hit a Timeout snail! Combo reset!'
          );
          playTone(220, 0.16, 'sawtooth', soundRef.current);
          spawnParticles(o.x + 14, o.y + 12, '#FFB5C8', 10);
        }
        if (o.x < -50) obstacles.splice(i, 1);
      }

      // Draw Sky
      ctx.fillStyle = '#D6ECFF';
      ctx.fillRect(0, 0, W, H);

      // Sun
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.arc(675, 56, 26, 0, Math.PI * 2);
      ctx.fill();

      // Parallax Clouds
      drawCloud(((120 - worldScroll * 0.25) % (W + 140) + W + 140) % (W + 140) - 70, 52, 0.9);
      drawCloud(((420 - worldScroll * 0.18) % (W + 140) + W + 140) % (W + 140) - 70, 40, 0.75);
      drawCloud(((660 - worldScroll * 0.3) % (W + 140) + W + 140) % (W + 140) - 70, 74, 0.85);

      // Parallax Distant Hills
      ctx.fillStyle = '#B6D286';
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      for (let x = 0; x <= W; x += 20) {
        const y = GROUND_Y - 28 - Math.sin((x + worldScroll * 0.35) * 0.012) * 18;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      // Foreground Meadow
      ctx.fillStyle = '#C5DE9D';
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.strokeStyle = '#4A3B32';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(W, GROUND_Y);
      ctx.stroke();

      // Scrolling Daisies on Grass
      for (let i = 0; i < 8; i++) {
        const fx = (((i * 110 - worldScroll * 0.9) % (W + 60)) + W + 60) % (W + 60) - 30;
        ctx.fillStyle = i % 2 === 0 ? '#FFB5C8' : '#FFFDF7';
        ctx.beginPath();
        ctx.arc(fx, GROUND_Y + 28, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FDE68A';
        ctx.beginPath();
        ctx.arc(fx, GROUND_Y + 28, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Toasts
      toasts.forEach((t) => {
        const ty = t.y + Math.sin(tick * 0.08 + t.bobPhase) * 6;
        ctx.fillStyle = '#FFF7D6';
        ctx.strokeStyle = '#4A3B32';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(t.x, ty, 30, 28, 8);
        ctx.fill();
        ctx.stroke();
        ctx.font = '16px sans-serif';
        ctx.fillText('🍞', t.x + 5, ty + 20);
      });

      // Draw Obstacles
      obstacles.forEach((o) => {
        ctx.fillStyle = o.kind === 'bug' ? '#FFE8EF' : '#EBF6FF';
        ctx.strokeStyle = '#4A3B32';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(o.x + 14, o.y + 13, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = '15px sans-serif';
        ctx.fillText(o.kind === 'bug' ? '🐛' : '🐢', o.x + 5, o.y + 19);
      });

      // Draw Duck
      drawDuck();

      // Speech Bubble above Duck
      if (speechTimer > 0 && speechText) {
        ctx.fillStyle = '#FFFDF7';
        ctx.strokeStyle = '#4A3B32';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(duck.x - 10, duck.y - 34, 92, 24, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#3B2F28';
        ctx.font = 'bold 11px Nunito, sans-serif';
        ctx.fillText(speechText, duck.x - 2, duck.y - 18);
      }

      // Draw & Update Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.life -= 0.03;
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

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameKey]);

  const handleReset = () => {
    setUnlockedIds([]);
    setLatestFact(null);
    setScore(0);
    setCombo(1);
    setStatusMsg('Fresh meadow! Hop & double-jump to unlock all 8 career facts!');
    setGameKey((k) => k + 1);
  };

  const revealAll = () => {
    setUnlockedIds(DUCK_FACTS.map((f) => f.id));
    setStatusMsg('All 8 career facts revealed in your scrapbook below!');
  };

  const progressPct = Math.round((unlockedIds.length / DUCK_FACTS.length) * 100);

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-14">
      {/* Game Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 border-[#4A3B32] bg-[#FFF8DB] p-5 shadow-[0_5px_0_rgba(74,59,50,0.1)]">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-[#3B2F28]">
            Duck’s Adventure — Side-Scrolling Fact Hunt
          </h2>
          <p className="font-hand text-base text-[#6F5E54]">{statusMsg}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#4A3B32] bg-[#FFFDF7] px-3 py-1 font-display text-xs font-bold">
            Score: {score} {combo > 1 ? `(x${combo})` : ''}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#4A3B32] bg-[#FDE68A] px-3 py-1 font-display text-xs font-bold">
            <Trophy size={13} /> Best: {highScore}
          </span>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="pill-btn bg-[#FFFDF7] px-3 py-1.5 text-xs"
            title="Toggle sound effects"
          >
            {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
          <button type="button" onClick={revealAll} className="pill-btn bg-[#CFE3C3] px-3 py-1.5 text-xs">
            <Eye size={14} /> Reveal All
          </button>
          <button type="button" onClick={handleReset} className="pill-btn bg-[#FFE8EF] px-3 py-1.5 text-xs">
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="rounded-2xl border-2 border-[#4A3B32] bg-[#FFFDF7] p-3">
        <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#3B2F28]">
          <span>Career Facts Discovered</span>
          <span>
            {unlockedIds.length} / {DUCK_FACTS.length} ({progressPct}%)
          </span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-[#FAF6EB]">
          <div
            className="h-full rounded-full bg-[#FFB5C8] transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Canvas Container */}
      <div className="story-card overflow-hidden bg-[#D6ECFF] p-3 md:p-4">
        <canvas
          ref={canvasRef}
          width={760}
          height={330}
          onClick={() => {
            jumpRequestRef.current = true;
          }}
          className="w-full cursor-pointer rounded-2xl border-2 border-[#4A3B32] bg-[#D6ECFF]"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onMouseDown={() => (keysRef.current.left = true)}
              onMouseUp={() => (keysRef.current.left = false)}
              onMouseLeave={() => (keysRef.current.left = false)}
              onTouchStart={() => (keysRef.current.left = true)}
              onTouchEnd={() => (keysRef.current.left = false)}
              className="pill-btn bg-[#FFFDF7] px-4 py-2 select-none"
            >
              <ArrowLeft size={17} /> Left
            </button>
            <button
              type="button"
              onClick={() => {
                jumpRequestRef.current = true;
              }}
              className="pill-btn bg-[#FDE68A] px-5 py-2 select-none"
            >
              <ArrowUp size={17} /> Hop / Double-Jump!
            </button>
            <button
              type="button"
              onMouseDown={() => (keysRef.current.right = true)}
              onMouseUp={() => (keysRef.current.right = false)}
              onMouseLeave={() => (keysRef.current.right = false)}
              onTouchStart={() => (keysRef.current.right = true)}
              onTouchEnd={() => (keysRef.current.right = false)}
              className="pill-btn bg-[#FFFDF7] px-4 py-2 select-none"
            >
              Right <ArrowRight size={17} />
            </button>
          </div>

          <span className="font-mono-code text-xs text-[#4A3B32]/80">
            Space / ↑ twice to Double-Jump · ← → to move
          </span>
        </div>
      </div>

      {/* Latest Unlocked Toast */}
      {latestFact && (
        <div className="animate-pop-in rounded-2xl border-2 border-[#4A3B32] bg-[#FFF3F6] p-4 shadow-[0_4px_0_rgba(74,59,50,0.1)]">
          <div className="flex items-center gap-2 font-display text-base font-bold text-[#3B2F28]">
            <Sparkles size={18} className="text-[#D97706]" />
            <span>
              {latestFact.icon} New Discovery: {latestFact.title}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#4A3B32]">{latestFact.fact}</p>
        </div>
      )}

      {/* Discovered Facts Scrapbook Grid */}
      <div>
        <h3 className="mb-3 font-display text-xl font-bold text-[#3B2F28]">
          Discovered Career Milestones ({unlockedIds.length}/{DUCK_FACTS.length})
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
                  {unlocked ? fact.title : 'Hidden Toast'}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#574940]">
                  {unlocked
                    ? fact.fact
                    : 'Collect floating toast in the meadow to unlock this fact!'}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
