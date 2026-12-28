import { useEffect, useRef, useState } from "react";

const STOPS = [
  "Mata Technologies",
  "MarioSof Solutions",
  "Cubeworks",
  "SanSan Global",
  "Rivan IT Cebu",
  "PAGASA Planetarium",
];

export default function ArcadeSection() {
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem("cebu_arcade_best") || 0);
    } catch {
      return 0;
    }
  });
  const [stamps, setStamps] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animId;
    let angle = 0;
    let targetAngle = Math.random() * Math.PI * 2;
    let pulse = 0;

    const draw = () => {
      const w = (canvas.width = canvas.clientWidth * window.devicePixelRatio);
      const h = (canvas.height = canvas.clientHeight * window.devicePixelRatio);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.32;

      // Compass ring
      ctx.strokeStyle = "rgba(248, 250, 252, 0.16)";
      ctx.lineWidth = 3 * window.devicePixelRatio;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Target stop node
      const tx = cx + Math.cos(targetAngle) * radius;
      const ty = cy + Math.sin(targetAngle) * radius;
      ctx.fillStyle = "#F7B801";
      ctx.beginPath();
      ctx.arc(
        tx,
        ty,
        (14 + pulse * 8) * window.devicePixelRatio,
        0,
        Math.PI * 2,
      );
      ctx.fill();

      // Sweeping runner
      if (running) angle += 0.035;
      const rx = cx + Math.cos(angle) * radius;
      const ry = cy + Math.sin(angle) * radius;
      ctx.fillStyle = "#FF6B35";
      ctx.beginPath();
      ctx.arc(rx, ry, 11 * window.devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();

      pulse = Math.max(0, pulse - 0.05);
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [running]);

  const handleHit = () => {
    if (!running) {
      setScore(0);
      setStamps([]);
      setRunning(true);
      return;
    }
    const nextScore = score + 100;
    setScore(nextScore);
    setBest((prev) => {
      const updated = Math.max(prev, nextScore);
      try {
        localStorage.setItem("cebu_arcade_best", String(updated));
      } catch {}
      return updated;
    });
    setStamps((prev) => {
      const nextStop = STOPS[prev.length % STOPS.length];
      return prev.includes(nextStop) ? prev : [...prev, nextStop];
    });
  };

  return (
    <section className="relative mx-auto max-w-5xl px-4 py-10">
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0B132B]/90 p-6 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF6B35]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#F7B801]/20 blur-3xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#F7B801] uppercase">
              Interactive Mini-Game
            </p>
            <h2 className="text-2xl font-bold text-white">Cebu Stop Dash</h2>
          </div>
          <div className="flex gap-4 font-mono text-sm text-slate-200">
            <span>
              Score: <strong className="text-[#FF6B35]">{score}</strong>
            </span>
            <span>
              Best: <strong className="text-[#F7B801]">{best}</strong>
            </span>
          </div>
        </div>

        <div className="relative mt-6 flex flex-col items-center">
          <canvas
            ref={canvasRef}
            onClick={handleHit}
            className="h-72 w-full max-w-md cursor-pointer rounded-xl border border-white/10 bg-[#070D1F]/80"
          />
          <button
            type="button"
            onClick={handleHit}
            className="mt-4 rounded-lg bg-[#FF6B35] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {running ? "Dash / Claim Stop" : "Start Tour Dash"}
          </button>
        </div>

        <div className="relative mt-6 flex flex-wrap gap-2">
          {STOPS.map((stop) => {
            const unlocked = stamps.includes(stop);
            return (
              <span
                key={stop}
                className={`rounded-full border px-3 py-1 text-xs ${
                  unlocked
                    ? "border-[#F7B801]/60 bg-[#F7B801]/15 text-[#F7B801]"
                    : "border-white/10 bg-white/5 text-slate-400"
                }`}
              >
                {unlocked ? "✓ " : ""}
                {stop}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
