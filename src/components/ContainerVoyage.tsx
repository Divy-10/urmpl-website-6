import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { PROCESS_STAGES } from '@/data/content';

/**
 * "Five stages, one accountable desk" — scroll-driven container loading & voyage sequence
 * adapted from Demo 1 and styled for Demo 6's corporate typography and navy palette.
 *
 * Desktop (>= 960px, motion allowed): Sticky stage driven by scroll progress via direct DOM transforms.
 * Clicking any stage row smoothly scrolls to that stage's loading point.
 * Mobile / reduced motion: Clean completed scene with all five stages readable.
 */

const VB_W = 1200;
const VB_H = 560;
const WATER = 392;
const DECK = 380;
const CW = 116;
const CH = 46;
const BOOM_Y = 86;
const PICK_X = 70;
const LIFT_Y = 150;
const COLOURS = ['#3ba4f2', '#1d4d84', '#c9732f', '#2f7d7a', '#b5432f'];

const SLOTS: Array<[number, number]> = [
  [520, DECK - CH],
  [640, DECK - CH],
  [760, DECK - CH],
  [580, DECK - CH * 2],
  [700, DECK - CH * 2],
];

const SPAN = 0.12;
const START = 0.04;
const SAIL_FROM = 0.7;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function containerPos(
  i: number,
  p: number,
): { x: number; y: number; carried: boolean; visible: boolean } {
  const t = clamp((p - (START + i * SPAN)) / SPAN);
  const [sx, sy] = SLOTS[i];
  const groundY = DECK - CH;
  if (t <= 0) return { x: -180, y: groundY, carried: false, visible: false };
  if (t < 0.3) return { x: lerp(-180, PICK_X, ease(t / 0.3)), y: groundY, carried: false, visible: true };
  if (t < 0.45) return { x: PICK_X, y: lerp(groundY, LIFT_Y, ease((t - 0.3) / 0.15)), carried: true, visible: true };
  if (t < 0.8) return { x: lerp(PICK_X, sx, ease((t - 0.45) / 0.35)), y: LIFT_Y, carried: true, visible: true };
  if (t < 1) return { x: sx, y: lerp(LIFT_Y, sy, ease((t - 0.8) / 0.2)), carried: true, visible: true };
  return { x: sx, y: sy, carried: false, visible: true };
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export function ContainerVoyage({
  showLink = true,
  asHero = false,
}: {
  showLink?: boolean;
  asHero?: boolean;
}) {
  const HeadingTag = asHero ? 'h1' : 'h2';
  const reduced = Boolean(useReducedMotion());
  const desktop = useMediaQuery('(min-width: 960px)');
  const animated = desktop && !reduced;

  const rootRef = useRef<HTMLElement>(null);
  const boxRefs = useRef<Array<SVGGElement | null>>([]);
  const trolleyRef = useRef<SVGGElement>(null);
  const cableRef = useRef<SVGLineElement>(null);
  const shipRef = useRef<SVGGElement>(null);
  const laneRef = useRef<SVGPathElement>(null);

  const [active, setActive] = useState(-1);
  const activeRef = useRef(-1);

  const apply = useCallback((p: number) => {
    let carrying: { x: number; y: number } | null = null;
    const sail = ease(clamp((p - SAIL_FROM) / (1 - SAIL_FROM)));
    const shipDx = sail * 900;

    SLOTS.forEach((_, i) => {
      const g = boxRefs.current[i];
      if (!g) return;
      const pos = containerPos(i, p);
      const onShip = !pos.carried && pos.x === SLOTS[i][0];
      g.style.transform = `translate(${(pos.x + (onShip ? shipDx : 0)).toFixed(1)}px, ${pos.y.toFixed(1)}px)`;
      g.style.opacity = pos.visible ? '1' : '0';
      if (pos.carried) carrying = { x: pos.x, y: pos.y };
    });

    const c = carrying as { x: number; y: number } | null;
    const tx = c ? c.x + CW / 2 : PICK_X + CW / 2;
    if (trolleyRef.current) {
      trolleyRef.current.style.transform = `translate(${tx.toFixed(1)}px, 0px)`;
    }
    if (cableRef.current) {
      cableRef.current.setAttribute('x1', tx.toFixed(1));
      cableRef.current.setAttribute('x2', tx.toFixed(1));
      cableRef.current.setAttribute('y2', (c ? c.y : LIFT_Y - 30).toFixed(1));
    }
    if (shipRef.current) {
      shipRef.current.style.transform = `translate(${shipDx.toFixed(1)}px, ${(
        Math.sin(p * 40) * 1.2
      ).toFixed(2)}px)`;
    }
    if (laneRef.current) {
      laneRef.current.style.strokeDashoffset = String(1 - sail);
    }

    const idx = p >= SAIL_FROM - 0.02 ? 4 : clamp(Math.floor((p - START) / SPAN), -1, 4);
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }
    rootRef.current?.style.setProperty('--p', p.toFixed(4));
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !animated) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height - vh;
      const p = clamp(total > 0 ? -r.top / total : 0);
      apply(p);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [animated, apply]);

  // Static / mobile / reduced-motion finished scene
  useEffect(() => {
    if (!animated) {
      SLOTS.forEach(([x, y], i) => {
        const g = boxRefs.current[i];
        if (g) {
          g.style.transform = `translate(${x}px, ${y}px)`;
          g.style.opacity = '1';
        }
      });
      if (shipRef.current) shipRef.current.style.transform = '';
      if (trolleyRef.current) {
        trolleyRef.current.style.transform = `translate(${PICK_X + CW / 2}px, 0px)`;
      }
      if (cableRef.current) {
        cableRef.current.setAttribute('x1', String(PICK_X + CW / 2));
        cableRef.current.setAttribute('x2', String(PICK_X + CW / 2));
        cableRef.current.setAttribute('y2', String(LIFT_Y - 30));
      }
      if (laneRef.current) laneRef.current.style.strokeDashoffset = '0';
      setActive(-1);
    }
  }, [animated]);

  const jumpToStage = (stageIndex: number) => {
    if (!animated || !rootRef.current) return;
    const el = rootRef.current;
    const rect = el.getBoundingClientRect();
    const topAbs = window.scrollY + rect.top;
    const total = el.offsetHeight - window.innerHeight;
    const targetP = START + (stageIndex + 0.55) * SPAN;
    window.scrollTo({
      top: topAbs + total * targetP,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={rootRef}
      className={`voyage ${animated ? 'voyage--pinned' : 'voyage--static'} ${asHero ? 'voyage--hero' : ''}`}
      aria-labelledby="voyage-title"
    >
      <div className="voyage__sticky">
        <div className="voyage__copy">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-[family-name:var(--font-head)] text-[12px] font-bold uppercase tracking-[0.12em] text-[#7bc7ff]">
              How We Work
            </span>
            <span className="h-px w-10 bg-white/25" aria-hidden="true" />
          </div>

          <HeadingTag id="voyage-title" className="voyage__title">
            From producer to port, <span className="text-[#3ba4f2]">one</span> accountable desk.
          </HeadingTag>

          <p className="voyage__lead">
            Every trade follows the same five stages, coordinated from Singapore.
          </p>

          <ol className="voyage__steps">
            {PROCESS_STAGES.map((stage, i) => {
              const isActive = animated && active === i;
              const isDone = animated && active > i;
              return (
                <li
                  key={stage.id}
                  className={`${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                >
                  <button
                    type="button"
                    onClick={() => jumpToStage(i)}
                    className="voyage__step-btn"
                  >
                    <span className="voyage__num" style={{ background: COLOURS[i] }}>
                      {String(stage.step).padStart(2, '0')}
                    </span>
                    <span className="voyage__step-body">
                      <span className="voyage__step-title">{stage.title}</span>
                      <span className="voyage__step-text">
                        <span>{stage.summary}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {showLink && (
            <div className="mt-6">
              <Link
                to="/how-we-work"
                className="inline-flex items-center gap-2 text-[13.5px] font-bold uppercase tracking-[0.08em] text-white hover:text-[#7bc7ff] transition-colors"
              >
                <span>How We Work</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>

        <div className="voyage__stage">
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            className="voyage__svg"
            role="img"
            aria-labelledby="voyage-svg-title"
          >
            <title id="voyage-svg-title">
              Illustration: a quay crane loads five containers — one for each stage of URMPL&apos;s
              five-stage trade process — onto a vessel, which then sails out.
            </title>
            <defs>
              <linearGradient id="vg-sea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#17426f" />
                <stop offset="1" stopColor="#06142a" />
              </linearGradient>
              <linearGradient id="vg-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0a1f3c" stopOpacity="0" />
                <stop offset="1" stopColor="#1f5a92" stopOpacity="0.55" />
              </linearGradient>
              <pattern id="vg-ribs" width="7" height="10" patternUnits="userSpaceOnUse">
                <rect width="7" height="10" fill="transparent" />
                <line x1="6.5" y1="0" x2="6.5" y2="10" stroke="#000" strokeOpacity="0.22" />
              </pattern>
            </defs>

            <rect x="0" y="0" width={VB_W} height={WATER} fill="url(#vg-sky)" />
            {/* Distant port skyline */}
            <path
              d="M600 392V360h30v-14h22v20h40v-30h18v30h50v-18h26v18h60v-26h24v26h70v-12h40v12h80v-22h20v22h120V392Z"
              fill="#1d4470"
              opacity="0.6"
            />
            <rect x="0" y={WATER} width={VB_W} height={VB_H - WATER} fill="url(#vg-sea)" />
            {Array.from({ length: 18 }, (_, i) => (
              <line
                key={i}
                x1={(i * 137) % 1150}
                y1={WATER + 12 + ((i * 29) % 140)}
                x2={((i * 137) % 1150) + 40 + (i % 4) * 20}
                y2={WATER + 12 + ((i * 29) % 140)}
                stroke="#9fd0ff"
                strokeOpacity="0.14"
                strokeWidth="1.5"
              />
            ))}

            {/* Sailing lane */}
            <path
              ref={laneRef}
              d={`M900 ${WATER + 40} C 1020 ${WATER + 30}, 1120 ${WATER - 10}, 1220 ${WATER - 40}`}
              pathLength={1}
              className="voyage__lane"
            />

            {/* Quay */}
            <rect x="-10" y={DECK} width="420" height={VB_H - DECK} fill="#13253f" />
            <rect x="-10" y={DECK} width="420" height="6" fill="#5d7491" />
            <rect x="400" y={DECK} width="10" height={VB_H - DECK} fill="#0b1a2f" />

            {/* Container Vessel */}
            <g ref={shipRef} className="voyage__ship">
              <path
                d={`M470 ${DECK} H1040 L1030 ${WATER + 26} H500 Q470 ${WATER + 10} 470 ${DECK} Z`}
                fill="#13294a"
              />
              <path
                d={`M478 ${WATER + 4} H1036 L1030 ${WATER + 26} H500 Q482 ${WATER + 16} 478 ${WATER + 4} Z`}
                fill="#9b2c2c"
              />
              <rect x="470" y={DECK} width="570" height="3" fill="#fff" opacity="0.25" />
              <rect x="900" y={DECK - 120} width="56" height="120" fill="#e9eef3" />
              {[0, 1, 2, 3, 4].map((k) => (
                <rect
                  key={k}
                  x="908"
                  y={DECK - 110 + k * 20}
                  width="40"
                  height="5"
                  fill="#1c3354"
                />
              ))}
              <rect x="890" y={DECK - 128} width="76" height="10" fill="#dfe6ee" />
              <rect x="968" y={DECK - 84} width="22" height="84" fill="#1c3354" />
              <rect x="968" y={DECK - 70} width="22" height="6" fill="#3ba4f2" />
            </g>

            {/* Quay Crane (rendered behind containers so carried container stays crisp) */}
            <g className="voyage__crane">
              <rect x="150" y={BOOM_Y} width="9" height={DECK - BOOM_Y} fill="#2a6cb0" />
              <rect x="300" y={BOOM_Y} width="9" height={DECK - BOOM_Y} fill="#2a6cb0" />
              <rect x="150" y="250" width="159" height="8" fill="#2a6cb0" />
              <line x1="150" y1="250" x2="309" y2={BOOM_Y + 30} stroke="#2a6cb0" strokeWidth="5" />
              <line x1="309" y1="250" x2="150" y2={BOOM_Y + 30} stroke="#2a6cb0" strokeWidth="5" />
              <rect x="0" y={BOOM_Y - 12} width="980" height="12" fill="#2a6cb0" />
              <polyline
                points={`228,${BOOM_Y - 12} 228,20 0,${BOOM_Y - 12}`}
                fill="none"
                stroke="#2a6cb0"
                strokeWidth="4"
              />
              <line x1="228" y1="20" x2="960" y2={BOOM_Y - 12} stroke="#2a6cb0" strokeWidth="3" />
              <line x1="228" y1="20" x2="600" y2={BOOM_Y - 12} stroke="#2a6cb0" strokeWidth="3" />
              {Array.from({ length: 24 }, (_, i) => (
                <line
                  key={i}
                  x1={i * 40}
                  y1={BOOM_Y - 12}
                  x2={i * 40 + 40}
                  y2={BOOM_Y}
                  stroke="#1d4d84"
                  strokeWidth="2"
                />
              ))}
              <rect x="250" y={BOOM_Y - 40} width="70" height="28" fill="#dfe6ee" />
              <circle cx="228" cy="16" r="4" fill="#ff5a4f" className="voyage__beacon" />
            </g>

            {/* 5 Process Containers */}
            {PROCESS_STAGES.map((stage, i) => (
              <g
                key={stage.id}
                ref={(el) => {
                  boxRefs.current[i] = el;
                }}
                className="voyage__box"
                style={
                  {
                    transform: `translate(${SLOTS[i][0]}px, ${SLOTS[i][1]}px)`,
                    '--i': i,
                  } as CSSProperties
                }
              >
                <rect width={CW} height={CH} fill={COLOURS[i]} />
                <rect width={CW} height={CH} fill="url(#vg-ribs)" />
                <rect width={CW} height="7" fill="#fff" opacity="0.18" />
                <rect width={CW} height={CH} fill="none" stroke="#000" strokeOpacity="0.35" />
                <text x="10" y="20" className="voyage__box-num">
                  {String(stage.step).padStart(2, '0')}
                </text>
                <text x="10" y="36" className="voyage__box-label">
                  {stage.shortTitle.toUpperCase()}
                </text>
              </g>
            ))}

            <line
              ref={cableRef}
              x1={PICK_X + CW / 2}
              y1={BOOM_Y + 10}
              x2={PICK_X + CW / 2}
              y2={LIFT_Y - 30}
              className="voyage__cable"
            />
            <g
              ref={trolleyRef}
              className="voyage__trolley"
              style={{ transform: `translate(${PICK_X + CW / 2}px, 0px)` }}
            >
              <rect x="-18" y={BOOM_Y} width="36" height="12" fill="#dfe6ee" />
            </g>
          </svg>

          <p className="voyage__caption">
            Illustration of how a trade moves — not a live shipment.
          </p>
          {animated && (
            <div className="voyage__progress" aria-hidden="true">
              <span />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
