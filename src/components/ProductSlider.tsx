import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PRODUCTS, getVertical } from '@/data/catalog';
import { useReducedMotion } from 'framer-motion';

type FilterKey = 'featured' | 'textile-yarns' | 'petrochemicals';

export function ProductSlider() {
  const [filter, setFilter] = useState<FilterKey>('featured');
  const trackRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const items =
    filter === 'featured'
      ? PRODUCTS.filter((p) => p.featured)
      : PRODUCTS.filter(
          (p) => p.category === filter || p.crossListed?.includes(filter),
        );

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: dir * step,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div>
      {/* Filter tabs + Slider arrows */}
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="inline-flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter featured products"
        >
          {(
            [
              { key: 'featured', label: 'Featured Selection (10)' },
              { key: 'textile-yarns', label: 'Textile Yarns' },
              { key: 'petrochemicals', label: 'Petrochemicals' },
            ] as const
          ).map((t) => {
            const active = filter === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(t.key);
                  trackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
                }}
                className={`min-h-[40px] rounded-[4px] border px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#1765d1] bg-[#1765d1] text-white'
                    : 'border-[#d6dfe8] bg-white text-[#39424e] hover:border-[#1765d1] hover:text-[#1765d1]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous products"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#cdd6e0] bg-white text-[#102b46] hover:border-[#1765d1] hover:text-[#1765d1] transition-colors cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next products"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1765d1] bg-[#1765d1] text-white hover:bg-[#1257b8] transition-colors cursor-pointer"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Horizontal slider track */}
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Featured products slider"
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:thin]"
      >
        {items.map((prod) => {
          const vertical = getVertical(prod.category);
          const quoteHref = `/request-quote?product=${encodeURIComponent(
            `${prod.category}/${prod.slug}`,
          )}`;
          return (
            <article
              key={prod.id}
              className="group snap-start shrink-0 w-[85vw] sm:w-[340px] lg:w-[366px] flex flex-col overflow-hidden rounded-[6px] border border-[#e5e9ee] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#c4d7ec] hover:shadow-[0_16px_36px_-14px_rgba(16,43,70,0.16)]"
            >
              <Link
                to={`/products/${prod.category}/${prod.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1f4f8]"
              >
                <img
                  src={prod.image.src}
                  alt={prod.image.alt}
                  loading="eager"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {prod.code && (
                  <span className="absolute top-3 left-3 rounded-[4px] bg-[#102b46]/90 px-2.5 py-1 font-[family-name:var(--font-head)] text-[11.5px] font-extrabold tracking-[0.06em] text-white">
                    {prod.code}
                  </span>
                )}
                {vertical && (
                  <span className="absolute bottom-3 left-3 rounded-[4px] bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold text-[#102b46]">
                    {vertical.shortName}
                  </span>
                )}
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[18.5px] font-bold text-[#171b22] group-hover:text-[#1765d1] transition-colors">
                  <Link to={`/products/${prod.category}/${prod.slug}`}>{prod.name}</Link>
                </h3>
                <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-[#5c6672]">
                  {prod.shortDescription}
                </p>

                <div className="mt-5 flex items-center gap-2.5 border-t border-[#eef2f6] pt-4">
                  <Link
                    to={`/products/${prod.category}/${prod.slug}`}
                    className="link-arrow text-[13.5px]"
                  >
                    View Specifications <ArrowRight size={14} />
                  </Link>
                  <Link
                    to={quoteHref}
                    className="ml-auto inline-flex min-h-[36px] items-center rounded-[4px] border border-[#d6dfe8] px-3 py-1.5 text-[12.5px] font-semibold text-[#102b46] hover:border-[#1765d1] hover:bg-[#e8f0fb] hover:text-[#1765d1] transition-colors"
                  >
                    Quote
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
