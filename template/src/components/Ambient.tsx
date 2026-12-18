import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** The cursor as a warm torch on the dark stage, plus a gold scroll-progress line. */
export function Ambient() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const x = useMotionValue(-999), y = useMotionValue(-999);
  const [mouse, setMouse] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setMouse(true);
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  const torch = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(255, 214, 160, 0.075), transparent 60%)`;
  return <>
    <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
    {mouse && <motion.div className="torch" style={{ background: torch }} aria-hidden />}
  </>;
}

/** Pulls its child toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const x = useSpring(0, { stiffness: 200, damping: 15 }), y = useSpring(0, { stiffness: 200, damping: 15 });
  return <motion.span style={{ x, y, display: "inline-block" }}
    onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength); }}
    onMouseLeave={() => { x.set(0); y.set(0); }}>{children}</motion.span>;
}
