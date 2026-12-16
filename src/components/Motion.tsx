import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 0.61, 0.36, 1] as const;

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 8,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(Boolean(reduced));

  useEffect(() => {
    if (reduced) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 280) {
        setShown(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const onScroll = () => {
      if (checkVisible()) {
        window.removeEventListener('scroll', onScroll);
        io.disconnect();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 280) {
          setShown(true);
          window.removeEventListener('scroll', onScroll);
          io.disconnect();
        }
      },
      { rootMargin: '280px 0px 280px 0px', threshold: 0.01 },
    );

    io.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.32, delay: Math.min(delay, 120) / 1000, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function HeroTextReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, delay: Math.min(delay, 0.18), ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  return <div className={`overflow-hidden ${className}`}>{children}</div>;
}

export function CountUp({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  return (
    <span className="tabular">
      {target}
      {suffix}
    </span>
  );
}
