import { useEffect, useRef } from "react";

/** The no-video stage: a flickering spotlight cone, a pool of light on the floor, and dust drifting in the beam. */
export function Spotlight({ children }: { children?: React.ReactNode }) {
  return <div className="spotlight" aria-hidden>
    <div className="beam" /><div className="lamp" /><div className="pool" />
    {children}
    <Dust />
  </div>;
}

/** Dust drifting up through a light beam. x / xNarrow: where the beam is, as a fraction of the width
 * (by default where the code-made spotlight is). */
export function Dust({ x, xNarrow = 0.5 }: { x?: number; xNarrow?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize(); window.addEventListener("resize", resize);
    const dust = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.3, v: Math.random() * 0.00025 + 0.00008, p: Math.random() * Math.PI * 2 }));
    const draw = (t: number) => {
      g.clearRect(0, 0, w, h);
      const narrow = w < 860;
      const beamX = narrow ? w * xNarrow : x !== undefined ? w * x : w - w * 0.14 - Math.min(w, h) * 0.35;
      for (const d of dust) {
        d.y -= d.v; if (d.y < -0.02) d.y = 1.02;
        const y = d.y * h, spread = (y / h) * Math.min(w, h) * 0.32 + 10;
        const x = beamX + (d.x - 0.5) * 2 * spread + Math.sin(t / 1800 + d.p) * 6;
        const inBeam = 1 - Math.abs(d.x - 0.5) * 2;
        g.globalAlpha = (0.15 + 0.55 * inBeam) * (0.6 + 0.4 * Math.sin(t / 900 + d.p));
        g.fillStyle = "#ffeccc"; g.beginPath(); g.arc(x, y, d.r, 0, Math.PI * 2); g.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [x, xNarrow]);
  return <canvas className="dust" ref={ref} aria-hidden />;
}
