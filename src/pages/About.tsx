import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { COMPANY, REASONS, TIMELINE, TRADE_MODELS, VISION_MISSION } from '@/data/company';
import { MARKETS, REGIONS } from '@/data/network';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
import { ParallaxFrame, Reveal } from '@/components/Motion';
import { TradeMap } from '@/components/TradeMap';

export function About() {
  usePageMeta(
    'About Us',
    'United Raw Material Pte. Ltd. (URMPL) — Singapore-based international trading and indenting company established in 2006.',
  );

  return (
    <>
      <PageHero
        eyebrow="About URMPL"
        title="A Singapore Trading House for Industrial Raw Materials"
        intro="Established on 30 May 2006, United Raw Material Pte. Ltd. trades and indents textile fibres, yarns, petrochemicals, and industrial commodities from Singapore."
        image={{
          src: '/images/port-city-blue-hour-2000.webp',
          alt: 'Singapore maritime and commercial port skyline at blue hour',
        }}
        crumbs={[{ label: 'About Us' }]}
      >
        <Link to="/request-quote" className="btn btn--primary">
          Request a Quote <ArrowRight size={16} />
        </Link>
        <Link to="/how-we-work" className="btn btn--ghost-light">
          How We Work
        </Link>
      </PageHero>

      {/* Who We Are + Registry */}
      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="eyebrow">Who We Are</p>
            <h2>Between the producer and the mill — one accountable desk.</h2>
            <p className="text-[16px] leading-[1.72] text-[#39424e]">
              United Raw Material Pte. Ltd. (URMPL) was incorporated in Singapore in 2006 as a
              general wholesale trading house (SSIC 46900). Our work centres on connecting industrial
              buyers’ raw material specifications with vetted primary producers.
            </p>
            <p className="text-[15.5px] leading-[1.72] text-[#5c6672]">
              Operating across textile yarns and petrochemical feedstocks and polymers — both on our
              own account and as an indenter — we coordinate specifications, contract terms,
              shipping documentation, and delivery follow-through from Singapore.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-[6px] border border-[#e5e9ee] bg-[#f6f9fc] p-5">
              <div>
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#5c6672]">
                  Legal Name
                </dt>
                <dd className="mt-0.5 text-[14.5px] font-semibold text-[#171b22]">
                  {COMPANY.legalName}
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#5c6672]">
                  Registration (UEN)
                </dt>
                <dd className="mt-0.5 text-[14.5px] font-semibold text-[#171b22] tabular">
                  {COMPANY.uen}
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#5c6672]">
                  Incorporated
                </dt>
                <dd className="mt-0.5 text-[14.5px] font-semibold text-[#171b22]">
                  {COMPANY.incorporatedOn}
                </dd>
              </div>
              <div>
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#5c6672]">
                  Principal Activity
                </dt>
                <dd className="mt-0.5 text-[14.5px] font-semibold text-[#171b22]">
                  {COMPANY.principalActivity}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="flex flex-col items-center gap-8 rounded-[6px] border border-[#e5e9ee] bg-[#eef4f8] p-5 sm:p-8 md:p-10">
              <div className="exp-graphic" role="img" aria-label="Established 2006 in Singapore">
                <span className="exp-graphic__arc" />
                <div className="exp-graphic__disc">
                  <span className="exp-graphic__value">{COMPANY.established}</span>
                  <span className="exp-graphic__label">Established</span>
                  <span className="exp-graphic__sub">Singapore · UEN {COMPANY.uen}</span>
                </div>
              </div>

              <ParallaxFrame className="aspect-[16/9] w-full rounded-[6px] border border-[#dce4ed]">
                <img
                  src="/images/hero-sea-1440.webp"
                  alt="International maritime container shipping across open ocean"
                  loading="lazy"
                  className="h-[116%] w-full object-cover"
                />
              </ParallaxFrame>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-pad--tight bg-[#eef4f8] border-y border-[#e5e9ee]">
        <div className="container-corporate grid grid-cols-1 gap-6 md:grid-cols-2">
          {VISION_MISSION.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 90}
              className="rounded-[6px] border border-[#dce4ed] bg-white p-7 md:p-8"
            >
              <p className="eyebrow">{item.label}</p>
              <blockquote className="m-0 font-[family-name:var(--font-head)] text-[19px] md:text-[21px] font-bold leading-[1.45] text-[#102b46]">
                “{item.text}”
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Documented Timeline */}
      <section className="section-pad bg-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Company Story"
            title="From 2006 to Today"
            intro="Documented milestones verified against Singapore business registry records and active international trading operations."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TIMELINE.map((t, i) => (
              <Reveal
                key={t.id}
                delay={i * 100}
                className="rounded-[6px] border border-[#e5e9ee] bg-[#fafcfe] p-7 border-t-4 border-t-[#1765d1]"
              >
                <span className="font-[family-name:var(--font-head)] text-[30px] font-extrabold text-[#1765d1] tabular">
                  {t.year}
                </span>
                <h3 className="mt-2 text-[19px] font-bold text-[#171b22]">{t.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#5c6672]">{t.description}</p>
                <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7b8694]">
                  Verified Source: {t.source}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Value & Trade Models */}
      <section className="section-pad bg-[#102b46] text-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Commercial Foundations"
            title="Why International Buyers Trade Through Singapore With URMPL"
            light
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r, i) => (
              <Reveal
                key={r.id}
                delay={(i % 3) * 70}
                className="rounded-[6px] border border-white/12 bg-white/[0.04] p-6"
              >
                <span className="font-[family-name:var(--font-head)] text-[13px] font-extrabold text-[#7bc7ff] tabular">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-[18px] font-bold text-white">{r.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#c2d3e4]">{r.text}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 border-t border-white/12 pt-12">
            <p className="eyebrow eyebrow--light">Contracting Structures</p>
            <h2 className="text-white mb-7">Trading &amp; Indenting Models</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {TRADE_MODELS.map((m) => (
                <div
                  key={m.id}
                  className="rounded-[6px] border border-white/15 bg-[#0b1f35] p-6 md:p-7"
                >
                  <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#7bc7ff]">
                    {m.kicker}
                  </p>
                  <h3 className="mt-1 text-[22px] font-bold text-white">{m.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#c7d7e7]">
                    {m.summary}
                  </p>
                  <ul className="mt-4 space-y-2 list-none p-0 m-0">
                    {m.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-[13.5px] text-[#dce8f5]"
                      >
                        <Check size={16} className="mt-0.5 shrink-0 text-[#3ba4f2]" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Preview */}
      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="eyebrow">Global Presence</p>
            <h2>Singapore at the Centre of Every Trade Lane</h2>
            <p className="text-[15.5px] leading-[1.7] text-[#5c6672]">
              From our Singapore headquarters, we coordinate raw material supply across five world
              regions and eleven listed markets.
            </p>
            <ul className="divide-y divide-[#e5e9ee] border-y border-[#e5e9ee] list-none p-0 m-0">
              {REGIONS.map((r) => (
                <li key={r.id} className="py-3 flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                  <span className="font-semibold text-[14px] text-[#102b46]">{r.name}</span>
                  <span className="text-[13.5px] text-[#5c6672]">
                    {MARKETS.filter((m) => m.region === r.id)
                      .map((m) => m.name)
                      .join(' · ')}
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/global-network" className="link-arrow">
              Explore Global Network <ArrowRight size={15} />
            </Link>
          </div>
          <div className="lg:col-span-7 rounded-[6px] bg-[#102b46] p-4 md:p-5">
            <TradeMap interactive={false} compact idPrefix="about-compact-map" />
          </div>
        </div>
      </section>

      {/* Leadership Notice (Verified Data Integrity) */}
      <section className="section-pad--tight bg-[#f6f9fc] border-t border-[#e5e9ee]">
        <div className="container-corporate flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[640px]">
            <p className="eyebrow">Leadership &amp; Governance</p>
            <h2>The People Behind the Singapore Desk</h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-[#5c6672]">
              Individual leadership profiles are published only upon management confirmation. For a
              direct commercial introduction with our directors or trading desk, please contact our
              Singapore office.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-[#5c6672]">
              <Info size={14} aria-hidden="true" className="text-[#1765d1]" />
              Registered office: {COMPANY.addressShort}
            </p>
          </div>
          <Link to="/contact" className="btn btn--navy shrink-0">
            Contact Singapore Office <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
