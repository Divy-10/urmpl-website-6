import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { COMPANY, REASONS, TIMELINE, TRADE_MODELS, VISION_MISSION } from '@/data/company';
import { MARKETS, REGIONS } from '@/data/network';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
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
        crumbs={[{ label: 'About Us' }]}
      >
        <Link to="/request-quote" className="btn btn--primary">
          Request a Quote <ArrowRight size={15} />
        </Link>
        <Link to="/how-we-work" className="btn btn--outline">
          How We Work
        </Link>
      </PageHero>

      {/* Company Overview & Maritime Photograph */}
      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate space-y-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6 space-y-4">
              <p className="eyebrow">Company Overview</p>
              <h2>Between the producer and the mill — one accountable desk.</h2>
              <p className="text-[15.5px] leading-[1.75] text-[#434e5c]">
                United Raw Material Pte. Ltd. (URMPL) was incorporated in Singapore in 2006 as a
                general wholesale trading house (SSIC 46900). Our work centres on connecting
                industrial buyers’ raw material specifications with vetted primary producers.
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#5b6674]">
                Operating across textile yarns and petrochemical feedstocks and polymers — both on
                our own account and as an indenter — we coordinate specifications, contract terms,
                shipping documentation, and delivery follow-through from Singapore.
              </p>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
              <img
                src="/images/hero-sea-1440.webp"
                alt="International maritime container shipping coordinated through Singapore"
                loading="eager"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          {/* Registry Details Strip */}
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#e6eaef] pt-8">
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Legal Name
              </dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-[#0d2238]">{COMPANY.legalName}</dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Registration (UEN)
              </dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-[#0d2238] tabular">{COMPANY.uen}</dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Incorporated
              </dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-[#0d2238]">
                {COMPANY.incorporatedOn}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Principal Activity
              </dt>
              <dd className="mt-1 text-[14.5px] font-semibold text-[#0d2238]">
                {COMPANY.principalActivity}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-pad bg-[#f8fafc] border-b border-[#e6eaef]">
        <div className="container-corporate grid grid-cols-1 gap-10 md:grid-cols-2">
          {VISION_MISSION.map((item) => (
            <div key={item.id} className="border-l-2 border-[#175cd3] pl-6">
              <p className="eyebrow">{item.label}</p>
              <blockquote className="m-0 font-[family-name:var(--font-head)] text-[19px] md:text-[21px] font-semibold leading-[1.5] text-[#0d2238]">
                “{item.text}”
              </blockquote>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Milestones */}
      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Milestones"
            title="From 2006 to Present Operations"
            intro="Documented history anchored in Singapore business registry records and ongoing physical commodity trades."
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {TIMELINE.map((t) => (
              <div key={t.id} className="border-t border-[#e6eaef] pt-5">
                <span className="font-[family-name:var(--font-head)] text-[26px] font-bold text-[#175cd3] tabular">
                  {t.year}
                </span>
                <h3 className="mt-2 text-[18px] font-semibold text-[#0d2238]">{t.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.68] text-[#5b6674]">{t.description}</p>
                <p className="mt-3 text-[12px] font-medium text-[#626e7d]">Source: {t.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contracting Models & Strengths */}
      <section className="section-pad bg-[#f8fafc] border-b border-[#e6eaef]">
        <div className="container-corporate space-y-14">
          <div>
            <SectionHeading
              eyebrow="Commercial Models"
              title="Trading & Indenting Structures"
              intro="We adapt the contracting framework to your procurement structure and supplier relationship."
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {TRADE_MODELS.map((m) => (
                <div
                  key={m.id}
                  className="rounded-[4px] border border-[#e6eaef] bg-white p-6 md:p-7"
                >
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#175cd3]">
                    {m.kicker}
                  </p>
                  <h3 className="mt-1 text-[20px] font-bold text-[#0d2238]">{m.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5b6674]">{m.summary}</p>
                  <ul className="mt-4 space-y-2 list-none p-0 m-0">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-[13.5px] text-[#434e5c]">
                        <Check size={15} className="mt-0.5 shrink-0 text-[#175cd3]" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#e6eaef] pt-12">
            <SectionHeading
              eyebrow="Approach"
              title="Why Industrial Buyers Work With Singapore"
            />
            <div className="grid grid-cols-1 gap-x-8 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
              {REASONS.map((r, i) => (
                <div key={r.id} className="border-t border-[#cfd7e2] pt-4">
                  <span className="text-[12px] font-semibold text-[#175cd3] tabular">0{i + 1}</span>
                  <h3 className="mt-1 text-[16.5px] font-semibold text-[#0d2238]">{r.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.62] text-[#5b6674]">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence & Governance */}
      <section className="section-pad bg-white">
        <div className="container-corporate space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="eyebrow">Global Presence</p>
              <h2>Singapore at the Centre of Every Trade Lane</h2>
              <p className="text-[15px] leading-[1.7] text-[#5b6674]">
                Coordinating international supply across five regions and eleven listed markets.
              </p>
              <dl className="divide-y divide-[#e6eaef] border-y border-[#e6eaef]">
                {REGIONS.map((r) => (
                  <div key={r.id} className="py-2.5 flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <dt className="font-semibold text-[13.5px] text-[#0d2238]">{r.name}</dt>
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
              <TradeMap interactive={false} compact theme="light" idPrefix="about-compact-map" />
            </div>
          </div>

          <div className="border-t border-[#e6eaef] pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-[640px]">
              <p className="eyebrow">Leadership &amp; Governance</p>
              <p className="text-[15px] leading-[1.68] text-[#434e5c]">
                For a direct commercial introduction with our directors or Singapore trading desk
                ({COMPANY.addressShort}), please reach out via our Contact page.
              </p>
            </div>
            <Link to="/contact" className="link-arrow shrink-0">
              Contact Singapore Office <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
