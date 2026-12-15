import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  INDUSTRIES,
  VERTICALS,
  getIndustry,
  getVertical,
  productsForIndustry,
} from '@/data/catalog';
import { REASONS } from '@/data/company';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Motion';
import { NotFound } from './NotFound';

export function IndustriesIndex() {
  usePageMeta(
    'Industries',
    'Industrial sectors supported by URMPL raw materials: synthetic fibres, weaving & texturising, resins & laminates, pharmaceuticals, agrochemicals, paints, detergents, lubricants.',
  );

  return (
    <>
      <PageHero
        eyebrow="Industries Served"
        title="Raw Materials for the Industries That Make Things"
        intro="URMPL connects raw material supply with manufacturers turning feedstocks, polymers, and yarns into fibres, fabrics, coatings, packaging, and formulations."
        image={{
          src: '/images/ind-weaving-texturising-1200.webp',
          alt: 'Industrial textile weaving and raw material manufacturing',
        }}
        crumbs={[{ label: 'Industries' }]}
      />

      {/* Sector Image Cards */}
      <section className="section-pad bg-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Downstream Sectors"
            title="Nine Manufacturing Sectors We Support"
            intro="Select any industry card below to view aligned verticals and published commodities."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, idx) => (
              <Reveal key={ind.id} delay={(idx % 3) * 70}>
                <Link
                  to={`/industries/${ind.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#e5e9ee] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1765d1]/50 hover:shadow-[var(--shadow)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#102b46]">
                    <img
                      src={ind.image.src}
                      alt={ind.image.alt}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-[4px] bg-[#102b46]/88 px-2.5 py-1 font-[family-name:var(--font-head)] text-[11px] font-bold text-white tabular">
                      0{ind.order}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[18.5px] font-bold text-[#171b22] group-hover:text-[#1765d1] transition-colors">
                      {ind.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-[#5c6672]">
                      {ind.intro}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#eef2f6] pt-3.5 text-[12.5px] font-semibold text-[#1765d1]">
                      <span>
                        {ind.categories.map((c) => getVertical(c)?.shortName ?? c).join(' · ')}
                      </span>
                      <ArrowUpRight size={16} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Coverage Matrix */}
      <section className="section-pad bg-[#eef4f8] border-t border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Vertical Coverage"
            title="Which Trading Verticals Supply Which Sectors"
            intro="Cross-reference industrial sectors with our active and enquiry-based commodity verticals."
          />

          <div className="overflow-x-auto rounded-[6px] border border-[#dce4ed] bg-white shadow-[var(--shadow-sm)]">
            <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#e5e9ee] bg-[#f6f9fc]">
                  <th className="py-3.5 px-5 font-[family-name:var(--font-head)] font-bold text-[#102b46]">
                    Industry Sector
                  </th>
                  {VERTICALS.map((v) => (
                    <th
                      key={v.id}
                      className="py-3.5 px-3 text-center font-[family-name:var(--font-head)] text-[12.5px] font-bold text-[#102b46]"
                    >
                      {v.shortName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f6]">
                {INDUSTRIES.map((ind) => (
                  <tr key={ind.id} className="hover:bg-[#f9fbfd]">
                    <td className="py-3.5 px-5 font-semibold text-[#171b22]">
                      <Link to={`/industries/${ind.slug}`} className="hover:text-[#1765d1]">
                        {ind.name}
                      </Link>
                    </td>
                    {VERTICALS.map((v) => {
                      const covered = ind.categories.includes(v.slug);
                      return (
                        <td key={v.id} className="py-3.5 px-3 text-center">
                          {covered ? (
                            <span
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e8f0fb] text-[#1765d1]"
                              title={`Supplied via ${v.name}`}
                              aria-label={`Covered by ${v.name}`}
                            >
                              <Check size={14} aria-hidden="true" />
                            </span>
                          ) : (
                            <span className="text-[#c5cfd9]" aria-label="Not primary">
                              —
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export function IndustryDetail() {
  const { slug = '' } = useParams();
  const ind = getIndustry(slug);

  usePageMeta(ind ? ind.name : 'Industry Not Found', ind?.intro);

  if (!ind) return <NotFound />;

  const matchedProducts = productsForIndustry(ind.slug);
  const verticals = ind.categories
    .map((c) => getVertical(c))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));
  const idx = INDUSTRIES.indexOf(ind);
  const next = INDUSTRIES[(idx + 1) % INDUSTRIES.length];

  return (
    <>
      <PageHero
        eyebrow={`Sector 0${ind.order} / 0${INDUSTRIES.length}`}
        title={ind.name}
        intro={ind.description}
        image={ind.image}
        crumbs={[
          { label: 'Industries', to: '/industries' },
          { label: ind.name },
        ]}
      >
        <Link
          to={`/request-quote?product=${encodeURIComponent(ind.name)}`}
          className="btn btn--primary"
        >
          Request Quote for {ind.name} <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-corporate space-y-12">
          <div>
            <p className="eyebrow">Supplying Verticals</p>
            <h2 className="text-[24px] mb-5">Trading Verticals Serving {ind.name}</h2>
            <div className="flex flex-wrap gap-3">
              {verticals.map((v) => (
                <Link
                  key={v.id}
                  to={`/products/${v.slug}`}
                  className="inline-flex items-center gap-2 rounded-[4px] border border-[#dce4ed] bg-[#f6f9fc] px-4 py-2.5 text-[14px] font-semibold text-[#102b46] hover:border-[#1765d1] hover:text-[#1765d1] transition-colors"
                >
                  <span>{v.name}</span>
                  <ArrowRight size={14} />
                </Link>
              ))}
            </div>
          </div>

          {matchedProducts.length > 0 ? (
            <div>
              <p className="eyebrow">Published Grades</p>
              <h2 className="text-[24px] mb-6">
                Published Commodities for {ind.name}
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {matchedProducts.map((p) => (
                  <Link
                    key={p.id}
                    to={`/products/${p.category}/${p.slug}`}
                    className="group flex flex-col overflow-hidden rounded-[6px] border border-[#e5e9ee] bg-white hover:border-[#1765d1]/50 hover:shadow-[var(--shadow)] transition-all"
                  >
                    <div className="relative aspect-[16/10] bg-[#102b46] overflow-hidden">
                      <img
                        src={p.image.src}
                        alt={p.image.alt}
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {p.code && (
                        <span className="absolute top-3 left-3 rounded-[4px] bg-[#102b46]/90 px-2.5 py-1 text-[11.5px] font-extrabold text-white">
                          {p.code}
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="text-[17.5px] font-bold text-[#171b22] group-hover:text-[#1765d1]">
                        {p.name}
                      </h3>
                      <p className="mt-2 text-[14px] text-[#5c6672]">{p.shortDescription}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-[6px] border border-[#dce4ed] bg-[#f6f9fc] p-7 md:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[600px]">
                <p className="eyebrow">Enquiry-Based Sourcing</p>
                <h2 className="text-[22px]">No individual grades published for this sector yet</h2>
                <p className="mt-2 text-[14.5px] text-[#5c6672]">
                  Tell us the chemical intermediate, resin, or raw material specification your plant
                  uses, indicative monthly volume, and destination port.
                </p>
              </div>
              <Link
                to={`/request-quote?product=${encodeURIComponent(ind.name)}`}
                className="btn btn--primary shrink-0"
              >
                Submit Sector Enquiry <ArrowRight size={16} />
              </Link>
            </div>
          )}

          {/* Buyer expectations */}
          <div className="border-t border-[#e5e9ee] pt-10">
            <p className="eyebrow">What Buyers Can Expect</p>
            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {REASONS.slice(0, 4).map((r) => (
                <div key={r.id} className="rounded-[6px] border border-[#e5e9ee] bg-[#fafcfe] p-5">
                  <h3 className="text-[16px] font-bold text-[#171b22]">{r.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5c6672]">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next Industry Strip */}
      <section className="bg-[#eef4f8] border-t border-[#e5e9ee]">
        <Link
          to={`/industries/${next.slug}`}
          className="container-corporate py-8 flex items-center justify-between group"
        >
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#5c6672]">
              Next Sector
            </p>
            <p className="mt-1 font-[family-name:var(--font-head)] text-[22px] font-extrabold text-[#102b46] group-hover:text-[#1765d1] transition-colors">
              {next.name}
            </p>
          </div>
          <ArrowRight
            size={22}
            className="text-[#1765d1] transition-transform duration-200 group-hover:translate-x-1.5"
          />
        </Link>
      </section>
    </>
  );
}
