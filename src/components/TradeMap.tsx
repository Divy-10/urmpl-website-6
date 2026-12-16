import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { MARKETS, REGIONS } from '@/data/network';
import { WORLD_LAND_PATH } from '@/lib/worldLand';
import { arcPath, MAP_HEIGHT, MAP_WIDTH, project } from '@/lib/geo';

export function TradeMap({
  interactive = true,
  compact = false,
  theme = 'light',
  idPrefix = 'urmpl-map',
}: {
  interactive?: boolean;
  compact?: boolean;
  theme?: 'light' | 'dark';
  idPrefix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [region, setRegion] = useState<string | null>(null);
  const [hoveredMarket, setHoveredMarket] = useState<string | null>(null);

  const isDark = theme === 'dark';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hub = MARKETS.find((m) => m.type === 'hub')!;
  const hubXY = useMemo(() => project(hub.lng, hub.lat), [hub.lng, hub.lat]);

  const lanes = useMemo(
    () =>
      MARKETS.filter((m) => m.type === 'market').map((m, i) => {
        const xy = project(m.lng, m.lat);
        return {
          m,
          xy,
          d: arcPath(hubXY, xy, m.region === 'north-america' ? 0.12 : 0.28),
          i,
        };
      }),
    [hubXY],
  );

  const visibleMarkets = useMemo(
    () =>
      region
        ? MARKETS.filter((m) => m.region === region)
        : MARKETS.filter((m) => m.type === 'market'),
    [region],
  );

  const activeRegionObj = REGIONS.find((r) => r.id === region);

  return (
    <div ref={ref} className={`trade-map ${isDark ? 'trade-map--dark' : ''} ${drawn ? 'is-drawn' : ''}`}>
      {interactive && (
        <div
          className="mb-4 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter trade network by region"
        >
          <button
            type="button"
            aria-pressed={region === null}
            onClick={() => setRegion(null)}
            className={`min-h-[38px] rounded-[4px] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
              region === null
                ? 'border-[#175cd3] bg-[#175cd3] text-white'
                : isDark
                  ? 'border-white/20 bg-white/5 text-white/85 hover:border-white/40'
                  : 'border-[#cfd7e2] bg-white text-[#0d2238] hover:border-[#175cd3]'
            }`}
          >
            All Regions
          </button>
          {REGIONS.map((r) => {
            const active = region === r.id;
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={active}
                onClick={() => setRegion(active ? null : r.id)}
                className={`min-h-[38px] rounded-[4px] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#175cd3] bg-[#175cd3] text-white'
                    : isDark
                      ? 'border-white/20 bg-white/5 text-white/85 hover:border-white/40'
                      : 'border-[#cfd7e2] bg-white text-[#0d2238] hover:border-[#175cd3]'
                }`}
              >
                {r.name}
              </button>
            );
          })}
        </div>
      )}

      <div
        className={`relative rounded-[4px] border p-3 md:p-5 ${
          isDark
            ? 'border-white/12 bg-[#0a1d31]/80'
            : 'border-[#e6eaef] bg-white'
        }`}
      >
        <svg
          viewBox={`0 40 ${MAP_WIDTH} ${MAP_HEIGHT - 40}`}
          role="img"
          aria-labelledby={`${idPrefix}-title`}
          className="w-full h-auto select-none"
        >
          <title id={`${idPrefix}-title`}>
            {`Pacific-centred map of URMPL listed markets connected from the Singapore hub: ${lanes
              .map((l) => l.m.name)
              .join(', ')}.`}
          </title>
          <defs>
            <pattern id={`${idPrefix}-dots`} width="5" height="5" patternUnits="userSpaceOnUse">
              <circle
                cx="2.5"
                cy="2.5"
                r="1.05"
                fill={isDark ? 'rgba(190, 218, 245, 0.28)' : 'rgba(13, 34, 56, 0.16)'}
              />
            </pattern>
            <radialGradient id={`${idPrefix}-glow`}>
              <stop offset="0" stopColor="#175cd3" stopOpacity={isDark ? '0.6' : '0.24'} />
              <stop offset="1" stopColor="#175cd3" stopOpacity="0" />
            </radialGradient>
          </defs>

          <path d={WORLD_LAND_PATH} fill={`url(#${idPrefix}-dots)`} />

          {lanes.map(({ m, d, i }) => {
            const dimmed =
              (region !== null && region !== m.region) ||
              (hoveredMarket !== null && hoveredMarket !== m.id);
            const hot =
              (region !== null && region === m.region) || hoveredMarket === m.id;
            return (
              <path
                key={m.id}
                d={d}
                pathLength={1}
                className={`trade-map__lane ${dimmed ? 'is-dim' : ''} ${hot ? 'is-hot' : ''}`}
                style={{ '--i': i } as CSSProperties}
              />
            );
          })}

          {lanes.map(({ m, xy }) => {
            const dimmed =
              (region !== null && region !== m.region) ||
              (hoveredMarket !== null && hoveredMarket !== m.id);
            const hot = hoveredMarket === m.id || (region !== null && region === m.region);
            return (
              <g
                key={m.id}
                onMouseEnter={() => setHoveredMarket(m.id)}
                onMouseLeave={() => setHoveredMarket(null)}
                style={{ opacity: dimmed ? 0.25 : 1, transition: 'opacity 0.22s ease' }}
                className="cursor-pointer"
              >
                <circle
                  cx={xy[0]}
                  cy={xy[1]}
                  r={hot ? 5 : 3.4}
                  fill={hot ? '#175cd3' : isDark ? '#ffffff' : '#0d2238'}
                  stroke={isDark ? '#0a1d31' : '#ffffff'}
                  strokeWidth="1.2"
                />
                {!compact && (
                  <text
                    x={xy[0] + (m.labelSide === 'left' ? -8 : m.labelSide === 'right' ? 8 : 0)}
                    y={xy[1] + (m.labelSide === 'top' ? -9 : m.labelSide === 'bottom' ? 14 : 3.5)}
                    textAnchor={
                      m.labelSide === 'left'
                        ? 'end'
                        : m.labelSide === 'right'
                          ? 'start'
                          : 'middle'
                    }
                    fill={
                      isDark
                        ? hot
                          ? '#ffffff'
                          : 'rgba(225, 238, 250, 0.86)'
                        : hot
                          ? '#0d2238'
                          : '#434e5c'
                    }
                    fontSize="10.5"
                    fontWeight={hot ? '700' : '500'}
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    {m.name}
                  </text>
                )}
              </g>
            );
          })}

          {/* Singapore Hub */}
          <circle cx={hubXY[0]} cy={hubXY[1]} r="28" fill={`url(#${idPrefix}-glow)`} />
          <circle cx={hubXY[0]} cy={hubXY[1]} r="5" className="trade-map__pulse" />
          <circle cx={hubXY[0]} cy={hubXY[1]} r="5.2" fill="#175cd3" stroke="#ffffff" strokeWidth="1.8" />
          <text
            x={hubXY[0]}
            y={hubXY[1] + 18}
            textAnchor="middle"
            fill={isDark ? '#ffffff' : '#0d2238'}
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Manrope, Inter, sans-serif"
          >
            Singapore Hub
          </text>
        </svg>

        <div
          className={`mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5 text-[12px] ${
            isDark ? 'border-white/10 text-[#9fb7cf]' : 'border-[#e6eaef] text-[#626e7d]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#175cd3] ring-2 ring-[#175cd3]/25" />
              Singapore Hub
            </span>
            <span className="inline-flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${isDark ? 'bg-white' : 'bg-[#0d2238]'}`} />
              Listed Market
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-[2px] w-4 bg-[#175cd3]" />
              Network Link
            </span>
          </div>
          <p>Illustrative network links from published data — not live vessel tracking.</p>
        </div>
      </div>

      {interactive && (
        <div
          className={`mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border px-4 py-3 text-[13px] ${
            isDark
              ? 'border-white/10 bg-white/[0.04]'
              : 'border-[#e6eaef] bg-white'
          }`}
        >
          <div>
            <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#0d2238]'}`}>
              {activeRegionObj ? activeRegionObj.name : 'All Listed Markets (11)'}:
            </span>{' '}
            <span className={isDark ? 'text-[#bdd0e3]' : 'text-[#434e5c]'}>
              {activeRegionObj
                ? activeRegionObj.description
                : 'Connected across five regions from our Singapore headquarters.'}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {visibleMarkets.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setHoveredMarket((cur) => (cur === m.id ? null : m.id))}
                onMouseEnter={() => setHoveredMarket(m.id)}
                onMouseLeave={() => setHoveredMarket(null)}
                onFocus={() => setHoveredMarket(m.id)}
                onBlur={() => setHoveredMarket(null)}
                className={`min-h-[36px] rounded-[4px] border px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
                  hoveredMarket === m.id
                    ? isDark
                      ? 'border-[#3ba4f2] bg-[#3ba4f2]/20 text-white'
                      : 'border-[#175cd3] bg-[#eef4fc] text-[#175cd3]'
                    : isDark
                      ? 'border-white/15 bg-white/5 text-[#d4e2f0]'
                      : 'border-[#e6eaef] bg-[#f8fafc] text-[#434e5c] hover:border-[#175cd3]'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
