import { useCallback, useEffect, useRef, useState } from "react";

const STOPS = [
  { name: "Mata Technologies", code: "DAY 1 • AM" },
  { name: "MarioSof Solutions", code: "DAY 1 • PM" },
  { name: "Cubeworks", code: "DAY 2 • AM" },
  { name: "SanSan Global", code: "DAY 2 • PM" },
  { name: "Rivan IT Cebu", code: "DAY 3 • AM" },
  { name: "PAGASA Planetarium", code: "DAY 3 • PM" },
];

const ROUND_SECONDS = 30;
const BEST_STORAGE_KEY = "cebu_arcade_best_v2";
const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

function playTone(type, combo = 0) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    const note = PENTATONIC[Math.max(0, combo - 1) % PENTATONIC.length];

    if (type === "perfect") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(note, now);
      osc.frequency.exponentialRampToValueAtTime(note * 1.35, now + 0.13);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.19);
    } else if (type === "good") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(note * 0.85, now);
      osc.frequency.exponentialRampToValueAtTime(note * 1.1, now + 0.1);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(98, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    }
    setTimeout(() => ctx.close().catch(() => {}), 260);
  } catch {
    // Ignore audio restrictions
  }
}

function normalizeAngleDelta(a, b) {
  let diff = (a - b) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return Math.abs(diff);
}

export default function ArcadeSection() {
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef({
    status: "idle", // "idle" | "playing" | "gameover"
    angle: Math.PI / 2,
    speed: 0.036,
    direction: 1,
    targetAngle: -Math.PI / 2,
    stopIndex: 0,
    score: 0,
    combo: 0,
    timeLeft: ROUND_SECONDS,
    trail: [],
    particles: [],
    rings: [],
    popups: [],
    flashAlpha: 0,
    flashColor: "#F7B801",
    shakeX: 0,
    shakeY: 0,
    hitStop: 0,
    sweepAngle: 0,
    beatenBest: false,
    lastTick: 0,
  });

  const [status, setStatus] = useState("idle");
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [lastCallout, setLastCallout] = useState("Press Space or Dash on Gold");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [newBestBadge, setNewBestBadge] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(BEST_STORAGE_KEY) || 0);
    } catch {
      return 0;
    }
  });

  const bestRef = useRef(best);
  bestRef.current = best;

  const spawnBurst = (x, y, color, count = 16) => {
    const s = stateRef.current;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = 1.8 + Math.random() * 4.2;
      s.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 1,
        color,
        size: 2.2 + Math.random() * 3,
      });
    }
  };

  const commitScore = useCallback((nextScore) => {
    setScore(nextScore);
    if (nextScore > bestRef.current && nextScore > 0) {
      bestRef.current = nextScore;
      stateRef.current.beatenBest = true;
      setBest(nextScore);
      setNewBestBadge(true);
      try {
        localStorage.setItem(BEST_STORAGE_KEY, String(nextScore));
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.status = "playing";
    s.angle = Math.PI / 2;
    s.direction = 1;
    s.speed = 0.036;
    s.stopIndex = 0;
    s.targetAngle = -Math.PI / 2 + (Math.random() - 0.5) * 0.8;
    s.score = 0;
    s.combo = 0;
    s.timeLeft = ROUND_SECONDS;
    s.trail = [];
    s.particles = [];
    s.rings = [];
    s.popups = [];
    s.flashAlpha = 0;
    s.shakeX = 0;
    s.shakeY = 0;
    s.hitStop = 0;
    s.beatenBest = false;
    s.lastTick = performance.now();

    setStatus("playing");
    setScore(0);
    setCombo(0);
    setTimeLeft(ROUND_SECONDS);
    setNewBestBadge(false);
    setLastCallout("Lock onto the gold checkpoint!");
  }, []);

  const triggerDash = useCallback(() => {
    const s = stateRef.current;
    if (s.status !== "playing") {
      startGame();
      return;
    }

    const canvas = canvasRef.current;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas ? canvas.width : 400;
    const h = canvas ? canvas.height : 400;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.31;

    const rx = cx + Math.cos(s.angle) * radius;
    const ry = cy + Math.sin(s.angle) * radius;
    const tx = cx + Math.cos(s.targetAngle) * radius;
    const ty = cy + Math.sin(s.targetAngle) * radius;
    const delta = normalizeAngleDelta(s.angle, s.targetAngle);

    if (delta <= 0.24) {
      const nextCombo = s.combo + 1;
      const multiplier = 1 + Math.floor((nextCombo - 1) / 3);
      const gained = 150 * multiplier;
      const nextScore = s.score + gained;

      s.score = nextScore;
      s.combo = nextCombo;
      s.direction *= -1;
      s.speed = Math.min(0.088, 0.036 + nextCombo * 0.0033);
      s.flashAlpha = 0.28;
      s.flashColor = "#F7B801";
      s.shakeX = (Math.random() - 0.5) * 9 * dpr;
      s.shakeY = (Math.random() - 0.5) * 9 * dpr;
      if (nextCombo % 3 === 0) s.hitStop = 0.045;

      const currentStop = STOPS[s.stopIndex % STOPS.length];
      s.stopIndex += 1;

      const offset = 1.15 + Math.random() * 2.1;
      s.targetAngle =
        (s.targetAngle + offset * (Math.random() > 0.5 ? 1 : -1)) %
        (Math.PI * 2);

      s.rings.push({
        x: tx,
        y: ty,
        r: 10 * dpr,
        maxR: 78 * dpr,
        color: "#F7B801",
        life: 1,
      });
      spawnBurst(rx, ry, "#F7B801", 20);
      s.popups.push({
        x: rx,
        y: ry - 14 * dpr,
        text: `PERFECT +${gained}`,
        color: "#F7B801",
        life: 1,
      });

      setCombo(nextCombo);
      setLastCallout(`PERFECT! ${currentStop.name} (${multiplier}x)`);
      commitScore(nextScore);
      if (soundEnabled) playTone("perfect", nextCombo);
    } else if (delta <= 0.48) {
      const nextCombo = s.combo + 1;
      const gained = 75;
      const nextScore = s.score + gained;

      s.score = nextScore;
      s.combo = nextCombo;
      s.direction *= -1;
      s.speed = Math.min(0.082, 0.035 + nextCombo * 0.0028);
      s.flashAlpha = 0.16;
      s.flashColor = "#FF6B35";
      s.shakeX = (Math.random() - 0.5) * 5 * dpr;
      s.shakeY = (Math.random() - 0.5) * 5 * dpr;

      const currentStop = STOPS[s.stopIndex % STOPS.length];
      s.stopIndex += 1;

      const offset = 1.2 + Math.random() * 1.9;
      s.targetAngle = (s.targetAngle + offset) % (Math.PI * 2);

      s.rings.push({
        x: tx,
        y: ty,
        r: 10 * dpr,
        maxR: 54 * dpr,
        color: "#FF6B35",
        life: 1,
      });
      spawnBurst(rx, ry, "#FF6B35", 12);
      s.popups.push({
        x: rx,
        y: ry - 14 * dpr,
        text: `GOOD +${gained}`,
        color: "#FF6B35",
        life: 1,
      });

      setCombo(nextCombo);
      setLastCallout(`GOOD hit on ${currentStop.name}`);
      commitScore(nextScore);
      if (soundEnabled) playTone("good", nextCombo);
    } else {
      s.combo = 0;
      s.timeLeft = Math.max(0, s.timeLeft - 2.5);
      s.flashAlpha = 0.28;
      s.flashColor = "#EF4444";
      s.shakeX = (Math.random() - 0.5) * 14 * dpr;
      s.shakeY = (Math.random() - 0.5) * 6 * dpr;

      s.rings.push({
        x: rx,
        y: ry,
        r: 8 * dpr,
        maxR: 46 * dpr,
        color: "#EF4444",
        life: 1,
      });
      spawnBurst(rx, ry, "#EF4444", 12);
      s.popups.push({
        x: rx,
        y: ry - 14 * dpr,
        text: "MISS -2.5s",
        color: "#F87171",
        life: 1,
      });

      setCombo(0);
      setTimeLeft(Number(s.timeLeft.toFixed(1)));
      setLastCallout("Missed the window (-2.5s penalty)");
      if (soundEnabled) playTone("miss");
    }
  }, [commitScore, soundEnabled, startGame]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        if (document.activeElement?.tagName === "BUTTON") return;
        e.preventDefault();
        triggerDash();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerDash]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const render = (now) => {
      const s = stateRef.current;
      const dt = s.lastTick ? Math.min(0.05, (now - s.lastTick) / 1000) : 0.016;
      s.lastTick = now;

      const dpr = window.devicePixelRatio || 1;
      const cssW = canvas.clientWidth || 420;
      const cssH = canvas.clientHeight || 360;
      if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
        canvas.width = cssW * dpr;
        canvas.height = cssH * dpr;
      }

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.31;

      s.sweepAngle = (s.sweepAngle + dt * 0.9) % (Math.PI * 2);

      if (s.hitStop > 0) {
        s.hitStop = Math.max(0, s.hitStop - dt);
      } else if (s.status === "playing") {
        s.timeLeft = Math.max(0, s.timeLeft - dt);
        setTimeLeft(Number(s.timeLeft.toFixed(1)));

        if (s.timeLeft <= 0) {
          s.status = "gameover";
          setStatus("gameover");
          setLastCallout("Time's up! Run another Cebu lap?");
        } else {
          s.angle =
            (s.angle + s.speed * s.direction * (dt * 60)) % (Math.PI * 2);
        }
      }

      ctx.clearRect(0, 0, w, h);

      ctx.save();
      ctx.translate(s.shakeX, s.shakeY);
      s.shakeX *= 0.82;
      s.shakeY *= 0.82;

      // Radial stage glow
      const bgGrad = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.1,
        cx,
        cy,
        Math.max(w, h) * 0.68,
      );
      bgGrad.addColorStop(0, "rgba(255, 107, 53, 0.14)");
      bgGrad.addColorStop(0.55, "rgba(18, 36, 78, 0.58)");
      bgGrad.addColorStop(1, "rgba(6, 11, 26, 0.96)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural grid
      const step = 32 * dpr;
      ctx.strokeStyle = "rgba(248, 250, 252, 0.04)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = cx % step; x < w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = cy % step; y < h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Rotating radar sector
      const radarGrad = ctx.createConicGradient(s.sweepAngle, cx, cy);
      radarGrad.addColorStop(0, "rgba(247, 184, 1, 0.13)");
      radarGrad.addColorStop(0.14, "rgba(247, 184, 1, 0)");
      radarGrad.addColorStop(1, "rgba(247, 184, 1, 0)");
      ctx.fillStyle = radarGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
      ctx.fill();

      // Compass degree ticks
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const inner = radius - (i % 6 === 0 ? 11 : 5) * dpr;
        const outer = radius + 4 * dpr;
        ctx.strokeStyle =
          i % 6 === 0 ? "rgba(247, 184, 1, 0.42)" : "rgba(248, 250, 252, 0.12)";
        ctx.lineWidth = (i % 6 === 0 ? 2 : 1) * dpr;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
        ctx.stroke();
      }

      // Hit zone arc (Good window)
      ctx.save();
      ctx.strokeStyle = "rgba(247, 184, 1, 0.24)";
      ctx.lineWidth = 14 * dpr;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy, radius, s.targetAngle - 0.48, s.targetAngle + 0.48);
      ctx.stroke();

      // Perfect sweet-spot arc
      ctx.strokeStyle = "rgba(247, 184, 1, 0.82)";
      ctx.lineWidth = 6 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, s.targetAngle - 0.24, s.targetAngle + 0.24);
      ctx.stroke();
      ctx.restore();

      // Main compass track
      ctx.strokeStyle = "rgba(248, 250, 252, 0.16)";
      ctx.lineWidth = 2.5 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Speed lines at higher combos
      if (s.combo >= 3 && s.status === "playing") {
        const streakCount = Math.min(14, s.combo * 2);
        ctx.strokeStyle = "rgba(255, 107, 53, 0.22)";
        ctx.lineWidth = 1.6 * dpr;
        for (let i = 0; i < streakCount; i++) {
          const a = (i / streakCount) * Math.PI * 2 + now * 0.0012;
          const r1 = radius * 1.18;
          const r2 = radius * 1.32;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
          ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
          ctx.stroke();
        }
      }

      // Runner trail
      const rx = cx + Math.cos(s.angle) * radius;
      const ry = cy + Math.sin(s.angle) * radius;
      if (s.status === "playing") {
        s.trail.push({ x: rx, y: ry });
        if (s.trail.length > 20) s.trail.shift();
      }
      for (let i = 0; i < s.trail.length; i++) {
        const pt = s.trail[i];
        const ratio = (i + 1) / s.trail.length;
        ctx.fillStyle = `rgba(255, 107, 53, ${ratio * 0.38})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, ratio * 8.5 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shockwave rings
      s.rings = s.rings.filter((ring) => ring.life > 0);
      for (const ring of s.rings) {
        ring.r += (ring.maxR - ring.r) * Math.min(1, dt * 10);
        ring.life -= dt * 2.1;
        ctx.strokeStyle = ring.color;
        ctx.globalAlpha = Math.max(0, ring.life * 0.72);
        ctx.lineWidth = 2.6 * dpr;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Target beacon
      const tx = cx + Math.cos(s.targetAngle) * radius;
      const ty = cy + Math.sin(s.targetAngle) * radius;
      const pulse = 1 + Math.sin(now * 0.0085) * 0.2;
      ctx.fillStyle = "rgba(247, 184, 1, 0.22)";
      ctx.beginPath();
      ctx.arc(tx, ty, 23 * pulse * dpr, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#F7B801";
      ctx.beginPath();
      ctx.arc(tx, ty, 11 * dpr, 0, Math.PI * 2);
      ctx.fill();

      // Runner marker
      ctx.fillStyle = "#FF6B35";
      ctx.beginPath();
      ctx.arc(rx, ry, 10.5 * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#FFF7ED";
      ctx.lineWidth = 2.2 * dpr;
      ctx.stroke();

      // Center HUD readout
      const activeStop = STOPS[s.stopIndex % STOPS.length];
      ctx.textAlign = "center";
      ctx.fillStyle = "#F7B801";
      ctx.font = `600 ${11 * dpr}px "JetBrains Mono", monospace`;
      ctx.fillText(activeStop.code, cx, cy - 11 * dpr);

      ctx.fillStyle = "#F8FAFC";
      ctx.font = `700 ${15 * dpr}px "Syne", sans-serif`;
      ctx.fillText(
        s.status === "playing" ? activeStop.name : "CEBU STOP DASH",
        cx,
        cy + 12 * dpr,
      );

      // Particles
      s.particles = s.particles.filter((p) => p.life > 0);
      for (const p of s.particles) {
        p.x += p.vx * dpr;
        p.y += p.vy * dpr;
        p.life -= dt * 2.2;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Floating callouts
      s.popups = s.popups.filter((pop) => pop.life > 0);
      for (const pop of s.popups) {
        pop.y -= 30 * dt * dpr;
        pop.life -= dt * 1.45;
        ctx.globalAlpha = Math.max(0, pop.life);
        ctx.fillStyle = pop.color;
        ctx.font = `700 ${13 * dpr}px "JetBrains Mono", monospace`;
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      // Edge flash
      if (s.flashAlpha > 0) {
        ctx.fillStyle = s.flashColor;
        ctx.globalAlpha = s.flashAlpha;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
        s.flashAlpha = Math.max(0, s.flashAlpha - dt * 1.15);
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerMove = (e) => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 5.5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const progressPct = Math.max(
    0,
    Math.min(100, (timeLeft / ROUND_SECONDS) * 100),
  );
  const multiplier = 1 + Math.floor(Math.max(0, combo - 1) / 3);
  const glowBorder =
    multiplier >= 3
      ? "border-[#F7B801]/50 shadow-[0_24px_90px_rgba(247,184,1,0.22)]"
      : multiplier === 2
        ? "border-[#FF6B35]/45 shadow-[0_24px_90px_rgba(255,107,53,0.22)]"
        : "border-white/15 shadow-[0_24px_80px_rgba(2,6,23,0.75)]";

  return (
    <section
      className="mx-auto w-full max-w-4xl"
      style={{ perspective: "1200px" }}
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 180ms ease-out, box-shadow 300ms ease",
        }}
        className={`relative overflow-hidden rounded-3xl border bg-[#0B132B]/90 p-5 backdrop-blur-xl sm:p-8 ${glowBorder}`}
      >
        <div className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[#FF6B35]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-28 h-72 w-72 rounded-full bg-[#F7B801]/18 blur-3xl" />

        {/* Header & Telemetry */}
        <div className="relative flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F7B801] shadow-[0_0_10px_#F7B801]" />
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#F7B801] uppercase">
                Tour Arcade • Reflex Mode
              </p>
              {newBestBadge && (
                <span className="rounded-full border border-[#F7B801]/50 bg-[#F7B801]/20 px-2 py-0.5 font-mono text-[10px] font-bold text-[#F7B801]">
                  NEW BEST
                </span>
              )}
            </div>
            <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Cebu Stop Dash
            </h2>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              {lastCallout}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2">
              <span className="text-slate-400">TIME </span>
              <strong className="text-white">{timeLeft.toFixed(1)}s</strong>
            </div>
            <div className="rounded-xl border border-[#FF6B35]/35 bg-[#FF6B35]/12 px-3.5 py-2">
              <span className="text-slate-300">SCORE </span>
              <strong className="text-[#FF6B35]">{score}</strong>
            </div>
            <div className="rounded-xl border border-[#F7B801]/35 bg-[#F7B801]/12 px-3.5 py-2">
              <span className="text-slate-300">BEST </span>
              <strong className="text-[#F7B801]">{best}</strong>
            </div>
            {combo > 0 && (
              <div className="rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-3 py-2 text-emerald-300">
                {combo}x • {multiplier}x
              </div>
            )}
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              className="cursor-pointer rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-slate-200 transition hover:border-[#F7B801]/60 hover:text-[#F7B801]"
            >
              {soundEnabled ? "SFX On" : "SFX Off"}
            </button>
          </div>
        </div>

        {/* Timer Bar */}
        <div className="relative mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F7B801] transition-[width] duration-100"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Stage */}
        <div className="relative mt-6 flex flex-col items-center">
          <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#060B1A] ring-1 ring-white/5">
            <canvas
              ref={canvasRef}
              onClick={triggerDash}
              className="block h-80 w-full cursor-pointer sm:h-96"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, #ffffff 3px, transparent 4px)",
              }}
            />

            {status !== "playing" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#060B1A]/75 px-6 text-center backdrop-blur-sm">
                <span className="rounded-full border border-[#F7B801]/40 bg-[#F7B801]/15 px-3 py-1 font-mono text-[11px] tracking-widest text-[#F7B801] uppercase">
                  {status === "gameover" ? "Round Complete" : "Ready to Dash"}
                </span>
                <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {status === "gameover"
                    ? `Final Score: ${score}`
                    : "Dash Into the Gold Arc"}
                </h3>
                <p className="mt-2 max-w-sm text-xs text-slate-300 sm:text-sm">
                  Click the stage, press{" "}
                  <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[#F7B801]">
                    Space
                  </kbd>
                  , or hit <strong className="text-white">Dash</strong> when the
                  coral runner enters the gold zone.
                </p>
                <button
                  type="button"
                  onClick={startGame}
                  className="mt-5 cursor-pointer rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#F7B801] px-7 py-2.5 text-sm font-bold text-[#0B132B] shadow-lg transition hover:brightness-110"
                >
                  {status === "gameover" ? "Play Again" : "Start Tour Dash"}
                </button>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={triggerDash}
              className="cursor-pointer rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#F7B801] px-8 py-2.5 text-sm font-bold text-[#0B132B] shadow-lg shadow-[#FF6B35]/20 transition hover:brightness-110 active:scale-[0.98]"
            >
              {status === "playing" ? `Dash (${combo}x)` : "Start Tour Dash"}
            </button>
            {status === "playing" && (
              <button
                type="button"
                onClick={startGame}
                className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
              >
                Restart
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
