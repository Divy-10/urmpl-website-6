import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  ShieldCheck,
  Ship,
} from 'lucide-react';
import { COMPANY, REASONS, yearsSinceFounding } from '@/data/company';
import { INDUSTRIES, PRODUCTS, VERTICALS, getVertical } from '@/data/catalog';
import { INSIGHTS } from '@/data/content';
import { usePageMeta } from '@/lib/seo';
import { CountUp, HeroTextReveal, ParallaxFrame, Reveal } from '@/components/Motion';
import { SectionHeading } from '@/components/SectionHeading';
import { ProductSlider } from '@/components/ProductSlider';
import { TradeMap } from '@/components/TradeMap';
import { ProcessTimeline } from '@/components/ProcessTimeline';

export function Home() {
  usePageMeta(
    null,
    'United Raw Material Pte. Ltd. (URMPL) — Singapore-based international trading and indenting company established in 2006 across textile yarns, petrochemicals, and industrial raw materials.',
  );

  const navigate = useNavigate();
  const [quickProduct, setQuickProduct] = useState('');
  const [activeIndustrySlug, setActiveIndustrySlug] = useState(INDUSTRIES[0].slug);

  const featuredIndustries = INDUSTRIES.filter((i) => i.featured);
  const activeIndustry =
    featuredIndustries.find((i) => i.slug === activeIndustrySlug) ?? featuredIndustries[0];

  return (
    <>
      {/* 01 · CINEMATIC HERO (Demo 5 Editorial Veil + Demo 1/4 Staggered Reveal) */}
      <section
        aria-labelledby="hero-title"
        className="relative min-h-[540px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#102b46] border-b border-[#e5e9ee]"
      >
        <div className="absolute inset-0">
          <img
            src="/images/hero-port-blue-hour-2400.webp"
            alt="Singapore international container terminal and maritime shipping at blue hour"
            loading="eager"
            className="h-full w-full object-cover object-[68%_50%] hero-zoom"
          />
          {/* Desktop white editorial veil for sharp contrast */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 bg-gradient-to-r from-white/97 via-white/90 via-42% to-white/10"
          />
          {/* Mobile legibility veil */}
          <div
            aria-hidden="true"
            className="md:hidden absolute inset-0 bg-gradient-to-b from-white/95 via-white/92 to-white/82"
          />
        </div>

        <div className="container-corporate relative z-10 py-14 md:py-20">
          <div className="max-w-[600px]">
            <HeroTextReveal delay={0.04}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c7dff7] bg-[#e8f0fb] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1765d1]">
                <span className="h-2 w-2 rounded-full bg-[#1765d1]" aria-hidden="true" />
                <span>Singapore Trading &amp; Indenting · Since {COMPANY.established}</span>
              </div>
            </HeroTextReveal>

            <HeroTextReveal delay={0.12}>
              <h1 id="hero-title" className="text-[#0e141c]">
                Connecting Global Raw Material Markets with{' '}
                <span className="text-[#1765d1]">Certified Industrial Supply</span>
              </h1>
            </HeroTextReveal>

            <HeroTextReveal delay={0.2}>
              <p className="mt-5 max-w-[530px] text-[16px] leading-[1.7] text-[#39424e]">
                United Raw Material Pte. Ltd. (URMPL) coordinates international sourcing,
                commercial contracting, and maritime execution across textile yarns, petrochemicals,
                polymers, and industrial commodities from Singapore.
              </p>
            </HeroTextReveal>

            <HeroTextReveal delay={0.28}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/products" className="btn btn--primary">
                  Explore Traded Products <ArrowRight size={16} />
                </Link>
                <Link to="/request-quote" className="btn btn--outline">
                  Request a Quote <ArrowRight size={16} />
                </Link>
              </div>
            </HeroTextReveal>

            <HeroTextReveal delay={0.36}>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#102b46]/10 pt-5 text-[13px] font-semibold text-[#39424e]">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#1765d1] shrink-0" aria-hidden="true" />
                  UEN {COMPANY.uen} · Singapore
                </span>
                <span className="inline-flex items-center gap-2">
                  <Ship size={17} className="text-[#1765d1] shrink-0" aria-hidden="true" />
                  Containerized &amp; Bulk Freight
                </span>
                <span className="inline-flex items-center gap-2">
                  <Anchor size={17} className="text-[#1765d1] shrink-0" aria-hidden="true" />
                  Trading &amp; Indenting
                </span>
              </div>
            </HeroTextReveal>
          </div>
        </div>
      </section>

      {/* 02 · ANIMATED COMPANY STATISTICS STRIP */}
      <section aria-label="Verified company metrics" className="bg-[#f6f9fc] border-b border-[#e5e9ee]">
        <div className="container-corporate py-10">
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            <Reveal delay={0} className="border-l-2 border-[#1765d1] pl-5">
              <dt className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#5c6672]">
                Incorporated in Singapore
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-head)] text-[34px] md:text-[40px] font-extrabold leading-none text-[#102b46]">
                <CountUp target={2006} />
              </dd>
              <p className="mt-1.5 text-[13px] text-[#5c6672]">UEN {COMPANY.uen}</p>
            </Reveal>

            <Reveal delay={70} className="border-l-2 border-[#1765d1] pl-5">
              <dt className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#5c6672]">
                Years Trading
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-head)] text-[34px] md:text-[40px] font-extrabold leading-none text-[#102b46]">
                <CountUp target={yearsSinceFounding()} suffix="+" />
              </dd>
              <p className="mt-1.5 text-[13px] text-[#5c6672]">Continuous Singapore operations</p>
            </Reveal>

            <Reveal delay={140} className="border-l-2 border-[#1765d1] pl-5">
              <dt className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#5c6672]">
                Published Commodities
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-head)] text-[34px] md:text-[40px] font-extrabold leading-none text-[#102b46]">
                <CountUp target={PRODUCTS.length} />
              </dd>
              <p className="mt-1.5 text-[13px] text-[#5c6672]">Across 6 business verticals</p>
            </Reveal>

            <Reveal delay={210} className="border-l-2 border-[#1765d1] pl-5">
              <dt className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#5c6672]">
                Listed Global Markets
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-head)] text-[34px] md:text-[40px] font-extrabold leading-none text-[#102b46]">
                <CountUp target={11} />
              </dd>
              <p className="mt-1.5 text-[13px] text-[#5c6672]">Connected across 5 world regions</p>
            </Reveal>
          </dl>
        </div>
      </section>

      {/* 03 · ABOUT URMPL (Editorial Split + Parallax + 2006 Emblem) */}
      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="eyebrow">Who We Are · Since 2006</p>
            <h2>Between producer and mill — one accountable desk in Singapore.</h2>
            <p className="text-[16px] leading-[1.72] text-[#39424e]">
              United Raw Material Pte. Ltd. was incorporated in Singapore on 30 May 2006 as a
              general wholesale trading house. We connect established producers with industrial
              manufacturers, arranging reliable supply of textile fibres, yarns, polyester
              feedstocks, polymers, and industrial raw materials.
            </p>
            <p className="text-[15.5px] leading-[1.72] text-[#5c6672]">
              Whether acting as a principal trading counterparty or coordinating direct contracts as
              an indenter, our focus remains constant: matching the right technical grade, aligning
              written commercial terms, and following cargo cleanly through to destination port.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link to="/about" className="btn btn--primary">
                About URMPL <ArrowRight size={16} />
              </Link>
              <Link to="/how-we-work" className="link-arrow">
                How We Trade &amp; Indent <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6 relative">
            <ParallaxFrame className="aspect-[16/11] rounded-[6px] border border-[#e5e9ee] shadow-[var(--shadow)]">
              <img
                src="/images/container-yard-aerial-2000.webp"
                alt="Aerial view of intermodal container port coordinated through Singapore"
                loading="lazy"
                className="h-[116%] w-full object-cover"
              />
            </ParallaxFrame>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 rounded-[6px] border border-[#e5e9ee] bg-white px-5 py-4 shadow-[var(--shadow)] flex items-center gap-4">
              <span className="font-[family-name:var(--font-head)] text-[28px] font-extrabold text-[#1765d1] tabular">
                2006
              </span>
              <div className="border-l border-[#e5e9ee] pl-4">
                <p className="font-[family-name:var(--font-head)] text-[13px] font-bold text-[#102b46]">
                  Headquartered in Singapore
                </p>
                <p className="text-[12px] text-[#5c6672] tabular">{COMPANY.coordinates}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 · SIX BUSINESS VERTICALS WITH CATEGORY PHOTOGRAPHY */}
      <section className="section-pad bg-[#eef4f8] border-y border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Business Verticals"
            title="Six Trading Verticals, One Singapore Desk"
            intro="Two core active portfolios in textile yarns and petrochemicals, complemented by four enquiry-based commodity verticals."
            aside={
              <Link to="/products" className="link-arrow">
                Explore Full Catalogue <ArrowRight size={15} />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VERTICALS.map((v, idx) => (
              <Reveal key={v.id} delay={(idx % 3) * 70}>
                <Link
                  to={`/products/${v.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#dce4ed] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1765d1]/50 hover:shadow-[var(--shadow)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102b46]">
                    <img
                      src={v.image.src}
                      alt={v.image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-[4px] bg-[#102b46]/88 px-2.5 py-1 font-[family-name:var(--font-head)] text-[11px] font-bold uppercase tracking-[0.08em] text-white tabular">
                      0{v.order}
                    </span>
                    <span
                      className={`absolute bottom-3 left-3 rounded-[4px] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] ${
                        v.availability === 'active'
                          ? 'bg-[#1765d1] text-white'
                          : 'bg-white/95 text-[#102b46]'
                      }`}
                    >
                      {v.availability === 'active' ? 'Published Range' : 'On Enquiry'}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[19px] font-bold text-[#171b22] group-hover:text-[#1765d1] transition-colors">
                      {v.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[14px] leading-[1.62] text-[#5c6672]">
                      {v.intro}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#eef2f6] pt-3.5 text-[12.5px] font-semibold text-[#102b46]">
                      <span className="text-[#5c6672] truncate pr-2">{v.highlights}</span>
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-[#1765d1] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · FEATURED PRODUCTS INTERACTIVE SLIDER */}
      <section className="section-pad bg-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Featured Commodities"
            title="Published Industrial Raw Materials"
            intro="Browse representative feedstocks, polymers, and yarns actively sourced through our Singapore desk. Select any commodity to view specifications or pre-fill a quote request."
            aside={
              <Link to="/products" className="btn btn--outline btn--sm">
                Browse All {PRODUCTS.length} Products <ArrowRight size={14} />
              </Link>
            }
          />
          <ProductSlider />
        </div>
      </section>

      {/* 06 · INTERACTIVE GLOBAL NETWORK MAP */}
      <section className="section-pad bg-[#102b46] text-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Global Network"
            title="Trade Lanes Coordinated From Singapore"
            intro="Filter by region to trace established buyer and producer corridors connecting Southeast Asia, South Asia, East Asia, Europe, and North America."
            light
            aside={
              <Link to="/global-network" className="btn btn--ghost-light btn--sm">
                Explore Global Network <ArrowRight size={14} />
              </Link>
            }
          />
          <TradeMap idPrefix="home-network-map" />
        </div>
      </section>

      {/* 07 · ANIMATED FIVE-STAGE TRADING PROCESS */}
      <section className="section-pad bg-white border-b border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="How We Work"
            title="Five Stages From Requirement to Delivery"
            intro="Every transaction — whether principal trading or direct indenting — follows five structured checkpoints managed from one Singapore desk."
            aside={
              <Link to="/how-we-work" className="link-arrow">
                Full Process &amp; Trade Models <ArrowRight size={15} />
              </Link>
            }
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* 08 · INDUSTRIES SERVED WITH INTERACTIVE IMAGE CARDS */}
      <section className="section-pad bg-[#eef4f8] border-b border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Industries Served"
            title="Downstream Manufacturing Sectors"
            intro="Select an industrial sector to preview its raw material alignment, or open the sector page for matched commodities."
            aside={
              <Link to="/industries" className="link-arrow">
                All {INDUSTRIES.length} Industries &amp; Coverage Matrix <ArrowRight size={15} />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Interactive Industry Selector Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {featuredIndustries.map((ind, idx) => {
                const isSelected = ind.slug === activeIndustry.slug;
                return (
                  <div
                    key={ind.id}
                    onMouseEnter={() => setActiveIndustrySlug(ind.slug)}
                    className={`group rounded-[6px] border p-4 transition-all duration-200 ${
                      isSelected
                        ? 'border-[#1765d1] bg-white shadow-[0_10px_26px_-14px_rgba(23,101,209,0.28)]'
                        : 'border-[#dce4ed] bg-white/80 hover:border-[#b5cbe0] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveIndustrySlug(ind.slug)}
                        className="text-left bg-transparent border-0 p-0 cursor-pointer flex-1"
                      >
                        <span className="font-[family-name:var(--font-head)] text-[11px] font-bold uppercase tracking-[0.1em] text-[#1765d1] tabular">
                          0{idx + 1}
                        </span>
                        <h3 className="mt-1 text-[16.5px] font-bold text-[#171b22] group-hover:text-[#1765d1] transition-colors">
                          {ind.name}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#5c6672]">
                          {ind.intro}
                        </p>
                      </button>
                      <Link
                        to={`/industries/${ind.slug}`}
                        aria-label={`Open ${ind.name} sector page`}
                        className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e5e9ee] text-[#1765d1] hover:bg-[#1765d1] hover:text-white transition-colors"
                      >
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Active Industry Preview Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 overflow-hidden rounded-[6px] border border-[#dce4ed] bg-white shadow-[var(--shadow)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102b46]">
                  <img
                    key={activeIndustry.image.src}
                    src={activeIndustry.image.src}
                    alt={activeIndustry.image.alt}
                    className="h-full w-full object-cover transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081525]/80 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-1.5">
                    {activeIndustry.categories.map((slug) => {
                      const v = getVertical(slug);
                      return (
                        <span
                          key={slug}
                          className="rounded-[3px] bg-white/95 px-2.5 py-0.5 text-[11.5px] font-semibold text-[#102b46]"
                        >
                          {v?.shortName ?? slug}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div className="p-6">
                  <p className="eyebrow">Selected Sector</p>
                  <h3 className="text-[21px] font-bold text-[#171b22]">{activeIndustry.name}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#5c6672]">
                    {activeIndustry.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link to={`/industries/${activeIndustry.slug}`} className="btn btn--primary btn--sm">
                      Explore {activeIndustry.name} <ArrowRight size={14} />
                    </Link>
                    <Link
                      to={`/request-quote?product=${encodeURIComponent(activeIndustry.name)}`}
                      className="btn btn--outline btn--sm"
                    >
                      Sector Enquiry
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09 · WHY CHOOSE URMPL */}
      <section className="section-pad bg-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Commercial Value"
            title="Why Industrial Buyers Rely on URMPL"
            intro="Two decades of Singapore trading governance combining technical product understanding, transparent contracts, and dependable follow-through."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r, idx) => (
              <Reveal
                key={r.id}
                delay={(idx % 3) * 70}
                className="flex flex-col justify-between rounded-[6px] border border-[#e5e9ee] bg-[#fafcfe] p-6 hover:border-[#b8cde2] hover:bg-white transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-[family-name:var(--font-head)] text-[13px] font-extrabold tracking-[0.08em] text-[#1765d1] tabular">
                      0{idx + 1}
                    </span>
                    <span className="rounded-[3px] bg-[#e8f0fb] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#102b46] tabular">
                      {r.metric} · {r.metricLabel}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-bold text-[#171b22]">{r.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5c6672]">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · COMPANY INSIGHTS & TRADE NOTES */}
      <section className="section-pad bg-[#eef4f8] border-y border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Insights & Trade Notes"
            title="Practical Guidance on International Sourcing"
            intro="Background notes on indenting workflows, yarn specification, and shipping documentation alignment prepared for industrial buyers."
            aside={
              <Link to="/insights" className="link-arrow">
                View All Insights <ArrowRight size={15} />
              </Link>
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {INSIGHTS.slice(0, 3).map((article, idx) => (
              <Reveal key={article.id} delay={idx * 80}>
                <Link
                  to={`/insights?article=${encodeURIComponent(article.id)}`}
                  className="group flex h-full flex-col justify-between rounded-[6px] border border-[#dce4ed] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1765d1]/50 hover:shadow-[var(--shadow)]"
                >
                  <div>
                    <div className="flex items-center justify-between text-[12px] font-semibold">
                      <span className="rounded-[3px] bg-[#e8f0fb] px-2.5 py-1 text-[#1765d1]">
                        {article.tag}
                      </span>
                      <span className="text-[#5c6672]">{article.readTime}</span>
                    </div>
                    <h3 className="mt-4 text-[18px] font-bold leading-[1.35] text-[#171b22] group-hover:text-[#1765d1] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.62] text-[#5c6672]">
                      {article.summary}
                    </p>
                  </div>
                  <span className="mt-5 link-arrow text-[13.5px]">
                    Read Note <ArrowRight size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11 · REQUEST A QUOTE & BUSINESS ENQUIRY CONVERSION BAND */}
      <section className="section-pad--tight bg-white">
        <div className="container-corporate">
          <div className="rounded-[8px] border border-[#dce5ef] bg-[#f6f9fc] p-7 md:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="eyebrow">Request a Quote</p>
              <h2>Start directly with your material.</h2>
              <p className="text-[15.5px] leading-[1.68] text-[#39424e]">
                Select a commodity below to pre-populate the quotation form, or contact our
                Singapore trading desk directly to discuss custom grades and repeat supply.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5 text-[13.5px] text-[#39424e]">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#102b46] hover:text-[#1765d1]"
                >
                  <Phone size={15} className="text-[#1765d1]" aria-hidden="true" />
                  {COMPANY.phone}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-[#1765d1]" aria-hidden="true" />
                  {COMPANY.addressShort}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate(
                    quickProduct
                      ? `/request-quote?product=${encodeURIComponent(quickProduct)}`
                      : '/request-quote',
                  );
                }}
                className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
              >
                <label htmlFor="home-quick-product" className="sr-only">
                  Choose a commodity for your quote request
                </label>
                <select
                  id="home-quick-product"
                  value={quickProduct}
                  onChange={(e) => setQuickProduct(e.target.value)}
                  className="h-12 w-full min-w-0 flex-1 rounded-[4px] border border-[#cdd6e0] bg-white px-3.5 text-[14.5px] text-[#171b22] focus:border-[#1765d1] focus:outline-none"
                >
                  <option value="">Choose a product (optional)…</option>
                  {VERTICALS.filter((v) => v.availability === 'active').map((v) => (
                    <optgroup key={v.id} label={v.name}>
                      {PRODUCTS.filter((p) => p.category === v.slug).map((p) => (
                        <option key={p.id} value={`${p.category}/${p.slug}`}>
                          {p.code ? `${p.code} — ` : ''}
                          {p.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <button type="submit" className="btn btn--primary h-12 px-6 shrink-0">
                  Continue to Quote <ArrowRight size={16} />
                </button>
              </form>
              <p className="mt-2.5 text-[12.5px] text-[#5c6672]">
                Need an unlisted chemical, mineral, agro, or packaging grade? Leave blank and
                specify in the RFQ form.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
