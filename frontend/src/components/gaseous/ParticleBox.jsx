import { useEffect, useRef } from "react";

const W = 600;
const H = 340;

/*
 * A small animated gas chamber used all over the lesson.
 *
 *   species  [{ n, color, r, M }]  particles of each kind
 *   temp     temperature in kelvin — speed grows with √(T/M)
 *   width    fraction (0–1) of the chamber the gas may use (the rest is a piston)
 *   piston   draws a movable piston at the right-hand edge of the gas
 *   onHits   called about once a second with the hits per second on the right-hand (piston) wall
 */
export default function ParticleBox({ species, temp = 300, width = 1, piston = false, onHits, label }) {
  const canvasRef = useRef(null);
  const live = useRef({ species, temp, width, piston, onHits });

  useEffect(() => { live.current = { species, temp, width, piston, onHits }; }, [species, temp, width, piston, onHits]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.3 : 1;
    const pools = []; // one array of particles per species
    let drawnWidth = live.current.width;
    let frame = 0;
    let last = performance.now();
    let hits = 0;
    let rate = null;
    let since = last;
    let visible = true;

    const spawn = (maxX) => {
      const ang = Math.random() * Math.PI * 2;
      const k = 0.55 + Math.random() * 0.9;
      return { x: 10 + Math.random() * Math.max(maxX - 20, 1), y: 10 + Math.random() * (H - 20), dx: Math.cos(ang) * k, dy: Math.sin(ang) * k };
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      if (!visible) { hits = 0; since = now; return; }

      const s = live.current;
      drawnWidth += (s.width - drawnWidth) * Math.min(1, dt * 8);
      const right = W * drawnWidth;
      ctx.clearRect(0, 0, W, H);

      s.species.forEach((sp, i) => {
        const pool = pools[i] || (pools[i] = []);
        while (pool.length < sp.n) pool.push(spawn(right));
        if (pool.length > sp.n) pool.length = sp.n;

        const r = sp.r || 6;
        const v = 110 * Math.sqrt(s.temp / 300) * Math.min(3, Math.sqrt(28 / (sp.M || 28))) * calm;
        ctx.fillStyle = sp.color;
        for (const p of pool) {
          p.x += p.dx * v * dt;
          p.y += p.dy * v * dt;
          if (p.x < r) { p.x = r; p.dx = Math.abs(p.dx); }
          if (p.x > right - r) { p.x = Math.max(right - r, r); p.dx = -Math.abs(p.dx); hits++; }
          if (p.y < r) { p.y = r; p.dy = Math.abs(p.dy); }
          if (p.y > H - r) { p.y = H - r; p.dy = -Math.abs(p.dy); }
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      pools.length = s.species.length;

      if (s.piston) {
        ctx.fillStyle = "rgba(148, 163, 184, .18)";
        ctx.fillRect(right, 0, W - right, H);
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(right, 0, 16, H);
        ctx.fillRect(right + 16, H / 2 - 9, W - right, 18);
      }

      if (now - since >= 900) {
        const fresh = (hits * 1000) / (now - since);
        rate = rate === null ? fresh : rate * 0.4 + fresh * 0.6; // smooth out the random noise
        if (s.onHits) s.onHits(Math.round(rate));
        hits = 0;
        since = now;
      }
    };

    // Stop doing work while the chamber is scrolled off screen.
    const io = "IntersectionObserver" in window
      ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; })
      : null;
    if (io) io.observe(canvas);
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); if (io) io.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} className="gs-chamber" role="img" aria-label={label || "Animated gas particles moving inside a container"} />;
}
