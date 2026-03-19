import { useEffect, useMemo, useRef } from "react";

type WindowAtmosphereProps = {
  className?: string;
};

type Droplet = {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  wobble: number;
  wobbleSpeed: number;
  trail: Array<{ x: number; y: number; a: number }>;
};

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

const WindowAtmosphere = ({ className }: WindowAtmosphereProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rainRef = useRef<HTMLCanvasElement | null>(null);

  const initial = useMemo(
    () => ({
      dropletCount: 26,
    }),
    [],
  );

  useEffect(() => {
    const container = containerRef.current;
    const rainCanvas = rainRef.current;
    if (!container || !rainCanvas) return;

    const rainCtx = rainCanvas.getContext("2d");
    if (!rainCtx) return;

    let raf = 0;
    let last = performance.now();

    let w = 0;
    let h = 0;
    let dpr = 1;

    const droplets: Droplet[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = clamp(window.devicePixelRatio || 1, 1, 2);

      for (const c of [rainCanvas]) {
        c.width = Math.floor(w * dpr);
        c.height = Math.floor(h * dpr);
        c.style.width = `${w}px`;
        c.style.height = `${h}px`;
      }

      rainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnDroplet = (i: number): Droplet => {
      const base = (i / Math.max(1, initial.dropletCount - 1)) * w;
      const r = 1.2 + (i % 4) * 0.55;
      const fast = i % 7 === 0;
      return {
        x: clamp(base + (Math.random() - 0.5) * 26, 0, w),
        y: Math.random() * h,
        r,
        vy: (fast ? 65 : 32) + Math.random() * (fast ? 40 : 24),
        vx: (Math.random() - 0.5) * 8,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.8 + Math.random() * 1.2,
        trail: [],
      };
    };

    const reset = () => {
      droplets.length = 0;
      for (let i = 0; i < initial.dropletCount; i++) droplets.push(spawnDroplet(i));
    };

    resize();
    reset();

    const drawRain = (dt: number) => {
      rainCtx.clearRect(0, 0, w, h);

      for (let i = 0; i < droplets.length; i++) {
        const d = droplets[i]!;

        d.wobble += dt * d.wobbleSpeed;
        const drift = Math.sin(d.wobble) * 10;

        d.x += (d.vx + drift * 0.06) * dt;
        d.y += d.vy * dt;

        if (d.x < -20) d.x = w + 20;
        if (d.x > w + 20) d.x = -20;

        d.trail.push({ x: d.x, y: d.y, a: 0.14 });
        if (d.trail.length > 18) d.trail.shift();
        for (const t of d.trail) t.a *= Math.pow(0.92, dt * 60);

        // Respawn
        if (d.y - d.r > h + 12) {
          droplets[i] = spawnDroplet(i);
          continue;
        }

        // Trail (thin streaks + bead highlights)
        rainCtx.lineCap = "round";
        for (let j = 1; j < d.trail.length; j++) {
          const p0 = d.trail[j - 1]!;
          const p1 = d.trail[j]!;
          const a = clamp(p1.a, 0, 0.12);
          rainCtx.strokeStyle = `rgba(200, 230, 255, ${a})`;
          rainCtx.lineWidth = Math.max(0.6, d.r * 0.35);
          rainCtx.beginPath();
          rainCtx.moveTo(p0.x, p0.y);
          rainCtx.lineTo(p1.x, p1.y);
          rainCtx.stroke();
        }

        // Bead
        const gx = d.x;
        const gy = d.y;
        const g = rainCtx.createRadialGradient(gx - d.r * 0.3, gy - d.r * 0.3, 0, gx, gy, d.r * 2.8);
        g.addColorStop(0, "rgba(255,255,255,0.20)");
        g.addColorStop(0.35, "rgba(210,235,255,0.10)");
        g.addColorStop(1, "rgba(120,180,235,0)");
        rainCtx.fillStyle = g;
        rainCtx.beginPath();
        rainCtx.ellipse(gx, gy, d.r * 1.6, d.r * 2.1, 0, 0, Math.PI * 2);
        rainCtx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = clamp((now - last) / 1000, 0.001, 0.04);
      last = now;
      drawRain(dt);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => {
      resize();
      reset();
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [initial.dropletCount]);

  return (
    <div
      ref={containerRef}
      className={[
        "relative w-full h-full pointer-events-none",
        "transition-opacity duration-500",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    >
      <canvas ref={rainRef} className="absolute inset-0" />
    </div>
  );
};

export default WindowAtmosphere;

