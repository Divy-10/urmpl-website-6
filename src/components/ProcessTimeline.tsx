import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROCESS_STAGES } from '@/data/content';

export function ProcessTimeline({ dark = false }: { dark?: boolean }) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const current = PROCESS_STAGES.find((s) => s.step === activeStep) ?? PROCESS_STAGES[0];

  useEffect(() => {
    if (reduced) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 120) {
        setShown(true);
        return true;
      }
      return false;
    };
    if (check()) return;
    const onScroll = () => {
      if (check()) {
        window.removeEventListener('scroll', onScroll);
        io.disconnect();
      }
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 120) {
          setShown(true);
          window.removeEventListener('scroll', onScroll);
          io.disconnect();
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 },
    );
    io.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  return (
    <div ref={ref}>
      {/* Desktop horizontal interactive timeline */}
      <div className="relative">
        {/* Animated connector line (desktop) */}
        <div
          aria-hidden="true"
          className={`hidden lg:block absolute top-6 left-[10%] right-[10%] h-[2px] ${
            dark ? 'bg-white/15' : 'bg-[#dce4ed]'
          }`}
        >
          <motion.div
            initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
            animate={shown || reduced ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
            className="h-full w-full origin-left bg-[#1765d1]"
          />
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-5 list-none m-0 p-0">
          {PROCESS_STAGES.map((stage, idx) => {
            const isActive = stage.step === activeStep;
            return (
              <motion.li
                key={stage.id}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={shown || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(idx * 0.07, 0.28),
                  ease: [0.22, 0.61, 0.36, 1],
                }}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => setActiveStep(stage.step)}
                  aria-expanded={isActive}
                  className={`group flex h-full w-full flex-col text-left rounded-[6px] border p-5 transition-all duration-200 cursor-pointer ${
                    dark
                      ? isActive
                        ? 'border-[#3ba4f2] bg-white/[0.09] shadow-lg'
                        : 'border-white/12 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]'
                      : isActive
                        ? 'border-[#1765d1] bg-white shadow-[0_12px_28px_-14px_rgba(23,101,209,0.28)]'
                        : 'border-[#e5e9ee] bg-white hover:border-[#b8cde2]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-full font-[family-name:var(--font-head)] text-[14px] font-extrabold tabular transition-colors ${
                        isActive
                          ? 'bg-[#1765d1] text-white'
                          : dark
                            ? 'bg-[#17395c] text-[#9fd3fa] group-hover:bg-[#1765d1] group-hover:text-white'
                            : 'bg-[#e8f0fb] text-[#1765d1] group-hover:bg-[#1765d1] group-hover:text-white'
                      }`}
                    >
                      0{stage.step}
                    </span>
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.1em] ${
                        isActive
                          ? dark
                            ? 'text-[#7bc7ff]'
                            : 'text-[#1765d1]'
                          : dark
                            ? 'text-white/40'
                            : 'text-[#8c97a4]'
                      }`}
                    >
                      Stage 0{stage.step}
                    </span>
                  </div>
                  <h3
                    className={`text-[17px] font-bold ${
                      dark ? 'text-white' : 'text-[#171b22]'
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-2 text-[13.5px] leading-[1.6] ${
                      dark ? 'text-[#bed0e2]' : 'text-[#5c6672]'
                    }`}
                  >
                    {stage.summary}
                  </p>
                </button>
              </motion.li>
            );
          })}
        </ol>
      </div>

      {/* Selected Stage Detail Strip */}
      <div
        className={`mt-6 rounded-[6px] border px-6 py-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between ${
          dark
            ? 'border-white/12 bg-white/[0.04] text-[#d6e4f2]'
            : 'border-[#dce5ef] bg-[#f6f9fc] text-[#39424e]'
        }`}
      >
        <div className="flex items-start sm:items-center gap-3">
          <span className="inline-flex shrink-0 rounded-[3px] bg-[#1765d1] px-2.5 py-1 font-[family-name:var(--font-head)] text-[11px] font-bold uppercase tracking-[0.08em] text-white tabular">
            Stage 0{current.step} · {current.shortTitle}
          </span>
          <p className="text-[14px] leading-[1.6]">{current.detail}</p>
        </div>
      </div>
    </div>
  );
}
