import type { Variants } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1] as const;
/** Children fade up out of a soft blur, one after another. */
export const stagger = (gap = 0.14, delay = 0.1): Variants => ({ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } });
export const blurUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.1, ease: EASE } },
};
/** Props that play a variants block once when it scrolls into view. */
export const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.25 } } as const;
