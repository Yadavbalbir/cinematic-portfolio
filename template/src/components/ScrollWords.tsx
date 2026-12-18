import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

/** Text that lights up word by word as it scrolls through the viewport. */
export function ScrollWords({ text, className, as = "p" }: { text: string; className?: string; as?: "p" | "h3" }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 55%"] });
  const words = text.split(" ");
  const Tag = as === "h3" ? motion.h3 : motion.p;
  return <Tag ref={ref as never} className={className} aria-label={text}>
    {words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}>{w}</Word>)}
  </Tag>;
}
function Word({ children, p, range }: { children: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.14, 1]);
  const blur = useTransform(p, range, ["blur(3px)", "blur(0px)"]);
  return <motion.span aria-hidden style={{ opacity, filter: blur, display: "inline-block", marginRight: "0.28em" }}>{children}</motion.span>;
}
