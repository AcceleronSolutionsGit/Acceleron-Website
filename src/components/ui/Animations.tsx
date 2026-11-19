import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function useMouseParallax(strength = 20) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 60, damping: 20 });
  const sy = useSpring(y, { stiffness: 60, damping: 20 });
  useEffect(() => {
    const h = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * strength;
      const ny = (e.clientY / window.innerHeight - 0.5) * strength;
      x.set(nx); y.set(ny);
    };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, [strength, x, y]);
  return { x: sx, y: sy };
}

/* enhanced Reveal with direction variants */
export function Reveal({ children, delay = 0, y = 30, x = 0, scale = 1, className = "" }: { children: ReactNode; delay?: number; y?: number; x?: number; scale?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CharReveal({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((c, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: "0.6em", filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.2 + (wi * 5 + i) * 0.025, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {c}
            </motion.span>
          ))}
          <span className="inline-block">&nbsp;</span>
        </span>
      ))}
    </span>
  );
}

export function InitialLoader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    onComplete();
  }, [onComplete]);

  return null;
}

export function MagneticButton({
  children, variant = "primary", href = "#", className = "",
}: { children: ReactNode; variant?: "primary" | "ghost"; href?: string; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const base = "group relative inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition-colors cursor-pointer";
  const styles = variant === "primary"
    ? "bg-brand-red text-white hover:bg-brand-red-dark shadow-xs"
    : "border border-border bg-background text-foreground hover:bg-muted";

  return (
    <a
      ref={ref}
      href={href}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

export function Counter({ to, suffix = "", duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.floor(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

/* ─────── enterprise section divider (replaces wavy svg with clean border) ─────── */

export function WaveDivider({ from = 'transparent', to = 'transparent', flip = false }: { from?: string; to?: string; flip?: boolean }) {
  return <div className="w-full border-t border-border/40 pointer-events-none" aria-hidden="true" />;
}
