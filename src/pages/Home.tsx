import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY, REASONS, yearsSinceFounding } from '@/data/company';
import { PRODUCTS, VERTICALS } from '@/data/catalog';
import { MARKETS, REGIONS } from '@/data/network';
import { usePageMeta } from '@/lib/seo';
import { HeroTextReveal, Reveal } from '@/components/Motion';
import { SectionHeading } from '@/components/SectionHeading';
import { TradeMap } from '@/components/TradeMap';
import { CtaBand } from '@/components/CtaBand';

export function Home() {
  usePageMeta(
    null,
    'United Raw Material Pte. Ltd. (URMPL) — Singapore-based international trading and indenting company established in 2006 across textile yarns, petrochemicals, and industrial raw materials.',
  );

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      {/* 1. MINIMAL ARCHITECTURAL HERO */}
      <section aria-labelledby="hero-title" className="border-b border-[#e6eaef] bg-white">
        <div className="container-corporate py-12 md:py-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-6">
            <HeroTextReveal delay={0.02}>
              <p className="eyebrow">Singapore · Est. {COMPANY.established}</p>
            </HeroTextReveal>

            <HeroTextReveal delay={0.06}>
              <h1 id="hero-title">
                Global Raw Materials, Coordinated From Singapore.
              </h1>
            </HeroTextReveal>

            <HeroTextReveal delay={0.1}>
              <p className="mt-4 max-w-[490px] text-[16px] leading-[1.72] text-[#434e5c]">
                United Raw Material Pte. Ltd. (URMPL) connects vetted industrial producers with
                manufacturers across textile yarns, petrochemicals, polymers, and industrial
                commodities.
              </p>
            </HeroTextReveal>

            <HeroTextReveal delay={0.14}>
              <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link to="/products" className="btn btn--primary">
                  Explore Products <ArrowRight size={15} />
                </Link>
                <Link to="/request-quote" className="link-arrow justify-center sm:justify-start">
                  Request a Quote <ArrowRight size={14} />
                </Link>
              </div>
            </HeroTextReveal>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
              <img
                src="/images/hero-port-blue-hour-2400.webp"
                alt="Singapore international container terminal and maritime shipping"
                loading="eager"
                className="aspect-[16/11] w-full object-cover object-[65%_50%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="section-pad border-b border-[#e6eaef] bg-[#f8fafc]">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="overflow-hidden rounded-[4px] border border-[#e6eaef] bg-white">
              <img
                src="/images/hero-sea-1440.webp"
                alt="Maritime container vessel in international transit"
                loading="eager"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>

          <Reveal className="lg:col-span-7 order-1 lg:order-2 space-y-4">
            <p className="eyebrow">About United Raw Material</p>
            <h2>Between the producer and the mill — one accountable desk.</h2>
            <p className="max-w-[580px] text-[15.5px] leading-[1.75] text-[#434e5c]">
              Incorporated in Singapore on 30 May 2006 (UEN {COMPANY.uen}), URMPL operates as
              both a principal trading counterparty and an international indenter across industrial
              raw materials.
            </p>
            <p className="max-w-[580px] text-[15.5px] leading-[1.75] text-[#5b6674]">
              Every order is managed cleanly from Singapore — aligning technical grade
              specification, written Incoterms, bank documentation, and vessel arrival through to
              destination port.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link to="/about" className="link-arrow">
                About URMPL <ArrowRight size={14} />
              </Link>
              <Link to="/how-we-work" className="link-arrow">
                How We Work <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. PRODUCT PORTFOLIO */}
      <section className="section-pad border-b border-[#e6eaef] bg-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Product Portfolio"
            title="Six Business Verticals"
            intro="Two active core ranges in textile yarns and petrochemicals, alongside four industrial verticals coordinated on enquiry."
            aside={
              <Link to="/products" className="link-arrow">
                Browse All {PRODUCTS.length} Products <ArrowRight size={14} />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {VERTICALS.map((v) => (
              <Link
                key={v.id}
                to={`/products/${v.slug}`}
                className="group block"
              >
                <div className="overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
                  <img
                    src={v.image.src}
                    alt={v.image.alt}
                    loading="eager"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-3">
                  <h3 className="text-[18px] font-semibold text-[#0d2238] group-hover:text-[#175cd3] transition-colors">
                    {v.name}
                  </h3>
                  <span className="text-[12px] font-medium text-[#626e7d] shrink-0">
                    {v.availability === 'active' ? 'Published' : 'On enquiry'}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5b6674]">{v.summary}</p>
              </Link>
            ))}
          </div>

          <div className="mt-12 border-t border-[#e6eaef] pt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d] shrink-0">
              Key Traded Codes
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {featuredProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.category}/${p.slug}`}
                  className="text-[13.5px] font-medium text-[#0d2238] hover:text-[#175cd3] transition-colors"
                >
                  {p.code ? `${p.code} — ${p.name}` : p.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. GLOBAL PRESENCE */}
      <section className="section-pad border-b border-[#e6eaef] bg-[#f8fafc]">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="eyebrow">Global Presence</p>
              <h2>Coordinated Across Five World Regions</h2>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-[#5b6674]">
                From our Singapore headquarters, URMPL supports industrial supply corridors across
                eleven listed buyer and producer markets.
              </p>
            </div>

            <dl className="divide-y divide-[#e6eaef] border-y border-[#e6eaef]">
              {REGIONS.map((r) => (
                <div key={r.id} className="py-3 flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-[13.5px] font-semibold text-[#0d2238]">{r.name}</dt>
                  <dd className="text-[13px] text-[#5b6674] sm:text-right">
                    {MARKETS.filter((m) => m.region === r.id)
                      .map((m) => m.name)
                      .join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>

            <Link to="/global-network" className="link-arrow">
              Explore Global Network <ArrowRight size={14} />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <TradeMap interactive={false} compact theme="light" idPrefix="home-network-map" />
          </div>
        </div>
      </section>

      {/* 5. WHY URMPL */}
      <section className="section-pad border-b border-[#e6eaef] bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="eyebrow">Why URMPL</p>
            <h2>Dependable Execution Over Spot Noise</h2>
            <p className="text-[15px] leading-[1.7] text-[#5b6674]">
              Two decades of disciplined commodity coordination backed by written contract clarity.
            </p>
            <div className="pt-1">
              <Link to="/industries" className="link-arrow">
                Industries We Support <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {REASONS.map((r, idx) => (
              <div key={r.id} className="border-t border-[#e6eaef] pt-5">
                <span className="text-[12px] font-semibold text-[#175cd3] tabular">
                  0{idx + 1}
                </span>
                <h3 className="mt-1.5 text-[17px] font-semibold text-[#0d2238]">{r.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-[#5b6674]">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BUSINESS CREDIBILITY */}
      <section aria-label="Company overview facts" className="border-b border-[#e6eaef] bg-[#f8fafc]">
        <div className="container-corporate py-12">
          <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#e6eaef]">
            <div className="lg:pr-8">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Incorporated
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-head)] text-[32px] font-bold leading-none text-[#0d2238] tabular">
                {COMPANY.established}
              </dd>
              <p className="mt-2 text-[13px] text-[#5b6674]">Singapore · UEN {COMPANY.uen}</p>
            </div>

            <div className="lg:px-8">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Trading Experience
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-head)] text-[32px] font-bold leading-none text-[#0d2238] tabular">
                {yearsSinceFounding()}+ yrs
              </dd>
              <p className="mt-2 text-[13px] text-[#5b6674]">Continuous operations</p>
            </div>

            <div className="lg:px-8">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Product Catalogue
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-head)] text-[32px] font-bold leading-none text-[#0d2238] tabular">
                {PRODUCTS.length}
              </dd>
              <p className="mt-2 text-[13px] text-[#5b6674]">Commodities across {VERTICALS.length} verticals</p>
            </div>

            <div className="lg:pl-8">
              <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Listed Network
              </dt>
              <dd className="mt-1.5 font-[family-name:var(--font-head)] text-[32px] font-bold leading-none text-[#0d2238] tabular">
                11
              </dd>
              <p className="mt-2 text-[13px] text-[#5b6674]">Markets in 5 world regions</p>
            </div>
          </dl>
        </div>
      </section>

      {/* 7. FINAL REQUEST A QUOTE BAND */}
      <CtaBand />
    </>
  );
}
