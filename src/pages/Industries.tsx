import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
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
        title="Raw Materials for Manufacturing Sectors"
        intro="URMPL coordinates industrial raw material supply for plants turning feedstocks, polymers, and yarns into finished fibres, fabrics, coatings, packaging, and formulations."
        crumbs={[
          { label: 'About Us', to: '/about' },
          { label: 'Industries' },
        ]}
      />

      {/* Sector Directory */}
      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Downstream Sectors"
            title="Nine Manufacturing Sectors We Support"
            intro="Select any sector below to view its supplying trading verticals and published commodities."
          />

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <Link key={ind.id} to={`/industries/${ind.slug}`} className="group block">
                <div className="overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
                  <img
                    src={ind.image.src}
                    alt={ind.image.alt}
                    loading="eager"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-3.5">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                    {ind.categories.map((c) => getVertical(c)?.shortName ?? c).join(' · ')}
                  </p>
                  <h3 className="mt-1 text-[17.5px] font-semibold text-[#0d2238] group-hover:text-[#175cd3] transition-colors">
                    {ind.name}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5b6674]">{ind.intro}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Coverage Matrix */}
      <section className="section-pad bg-[#f8fafc]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Vertical Coverage"
            title="Trading Vertical Alignment Matrix"
            intro="Cross-reference downstream sectors with our active and enquiry-based commodity portfolios."
          />

          <div className="overflow-x-auto rounded-[4px] border border-[#e6eaef] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[#e6eaef] bg-[#f8fafc]">
                  <th className="py-3.5 px-5 font-[family-name:var(--font-head)] font-semibold text-[#0d2238]">
                    Industry Sector
                  </th>
                  {VERTICALS.map((v) => (
                    <th
                      key={v.id}
                      className="py-3.5 px-3 text-center font-[family-name:var(--font-head)] text-[12px] font-semibold text-[#0d2238]"
                    >
                      {v.shortName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f6]">
                {INDUSTRIES.map((ind) => (
                  <tr key={ind.id} className="hover:bg-[#f8fafc] transition-colors">
                    <td className="py-3.5 px-5 font-medium text-[#0d2238]">
                      <Link to={`/industries/${ind.slug}`} className="hover:text-[#175cd3]">
                        {ind.name}
                      </Link>
                    </td>
                    {VERTICALS.map((v) => {
                      const covered = ind.categories.includes(v.slug);
                      return (
                        <td key={v.id} className="py-3.5 px-3 text-center">
                          {covered ? (
                            <span
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#eef4fc] text-[#175cd3]"
                              title={`Supplied via ${v.name}`}
                              aria-label={`Covered by ${v.name}`}
                            >
                              <Check size={13} aria-hidden="true" />
                            </span>
                          ) : (
                            <span className="text-[#cfd7e2]" aria-label="Not primary">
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
        crumbs={[
          { label: 'Industries', to: '/industries' },
          { label: ind.name },
        ]}
      >
        <Link
          to={`/request-quote?product=${encodeURIComponent(ind.name)}`}
          className="btn btn--primary"
        >
          Request Quote for {ind.name} <ArrowRight size={15} />
        </Link>
      </PageHero>

      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate space-y-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
              <img
                src={ind.image.src}
                alt={ind.image.alt}
                loading="eager"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow">Supplying Verticals</p>
              <h2 className="text-[23px]">Trading Verticals Serving {ind.name}</h2>
              <p className="text-[15px] leading-[1.7] text-[#5b6674]">{ind.intro}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                {verticals.map((v) => (
                  <Link
                    key={v.id}
                    to={`/products/${v.slug}`}
                    className="inline-flex items-center gap-2 rounded-[4px] border border-[#cfd7e2] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0d2238] hover:border-[#175cd3] hover:text-[#175cd3] transition-colors"
                  >
                    <span>{v.name}</span>
                    <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {matchedProducts.length > 0 ? (
            <div className="border-t border-[#e6eaef] pt-12">
              <p className="eyebrow">Published Grades</p>
              <h2 className="text-[23px] mb-6">Published Commodities for {ind.name}</h2>
              <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                {matchedProducts.map((p) => (
                  <Link key={p.id} to={`/products/${p.category}/${p.slug}`} className="group block">
                    <div className="overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
                      <img
                        src={p.image.src}
                        alt={p.image.alt}
                        loading="eager"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    {p.code && (
                      <p className="mt-3 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                        {p.code}
                      </p>
                    )}
                    <h3 className="mt-1 text-[17.5px] font-semibold text-[#0d2238] group-hover:text-[#175cd3] transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-[#5b6674]">{p.shortDescription}</p>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-[4px] border border-[#e6eaef] bg-[#f8fafc] p-7 md:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="max-w-[600px]">
                <p className="eyebrow">Direct Sourcing</p>
                <h2 className="text-[21px]">Grades Coordinated on Direct Enquiry</h2>
                <p className="mt-2 text-[14.5px] text-[#5b6674]">
                  Tell us the chemical intermediate, resin, or raw material specification your plant
                  uses, indicative monthly volume, and destination port.
                </p>
              </div>
              <Link
                to={`/request-quote?product=${encodeURIComponent(ind.name)}`}
                className="btn btn--primary shrink-0"
              >
                Submit Sector Enquiry <ArrowRight size={15} />
              </Link>
            </div>
          )}

          {/* Buyer expectations */}
          <div className="border-t border-[#e6eaef] pt-10">
            <p className="eyebrow">Buyer Standards</p>
            <div className="mt-4 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {REASONS.slice(0, 4).map((r) => (
                <div key={r.id}>
                  <h3 className="text-[16px] font-semibold text-[#0d2238]">{r.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5b6674]">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next Industry Strip */}
      <section className="bg-[#f8fafc]">
        <Link
          to={`/industries/${next.slug}`}
          className="container-corporate py-8 flex items-center justify-between group"
        >
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#626e7d]">
              Next Sector
            </p>
            <p className="mt-1 font-[family-name:var(--font-head)] text-[20px] font-bold text-[#0d2238] group-hover:text-[#175cd3] transition-colors">
              {next.name}
            </p>
          </div>
          <ArrowRight
            size={20}
            className="text-[#175cd3] transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </section>
    </>
  );
}
