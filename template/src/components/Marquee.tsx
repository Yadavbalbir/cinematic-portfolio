import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

/** A "NOW SHOWING" ticker that speeds up, flips direction and leans with your scroll. */
export function Marquee({ items, label = "Now showing" }: { items: string[]; label?: string }) {
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(velocity, [-2500, 2500], [10, -10]);
  const x = useMotionValue(0), dir = useRef(-1);
  useAnimationFrame((_, delta) => {
    const b = boost.get();
    if (b < -0.05) dir.current = 1; else if (b > 0.05) dir.current = -1;
    x.set(wrap(-50, 0, x.get() + dir.current * 1.6 * (delta / 1000) * (1 + Math.abs(b))));
  });
  const tx = useTransform(x, (v) => `${v}%`);
  const group = [label, ...items];
  return <div className="marquee" aria-hidden>
    <motion.div className="marquee-track" style={{ x: tx, skewX: skew }}>
      {[0, 1].map((k) => <div className="marquee-group" key={k}>
        {group.map((t, i) => <span key={i} className={i % 2 ? "m-fill" : "m-line"}>{t}<i className="m-dot" /></span>)}
      </div>)}
    </motion.div>
  </div>;
}
