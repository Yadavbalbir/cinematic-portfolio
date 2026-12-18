import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** A small warm dot that grows into a gold ring over links. Mouse only; touch devices keep the normal cursor. */
export function Cursor() {
  const [on, setOn] = useState(false), [big, setBig] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 30, stiffness: 380, mass: 0.5 }), sy = useSpring(y, { damping: 30, stiffness: 380, mass: 0.5 });
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOn(true); document.body.classList.add("has-cursor");
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); setBig(!!(e.target as Element).closest?.("a, button")); };
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); document.body.classList.remove("has-cursor"); };
  }, [x, y]);
  if (!on) return null;
  const s = big ? 48 : 10;
  return <motion.div className="cursor" style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
    animate={{ width: s, height: s, backgroundColor: big ? "rgba(212,175,55,0.10)" : "rgba(235,215,195,0.95)" }} transition={{ type: "spring", damping: 28, stiffness: 320 }} />;
}
