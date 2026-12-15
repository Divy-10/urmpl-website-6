import { Link } from 'react-router-dom';
import { ArrowRight, Globe, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { MARKETS, NETWORK_PRINCIPLES, REGIONS } from '@/data/network';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Motion';
import { TradeMap } from '@/components/TradeMap';

export function GlobalNetwork() {
  usePageMeta(
    'Global Network',
    'URMPL connects producers and industrial buyers across Southeast Asia, South Asia, East Asia, Europe, and North America from its Singapore hub.',
  );

  return (
    <>
      <PageHero
        eyebrow="Global Network"
        title="Connected to Markets. Anchored in Singapore."
        intro="From one headquarters in Singapore, URMPL coordinates international trading and indenting relationships across five world regions and eleven listed markets."
        image={{
          src: '/images/container-yard-aerial-2000.webp',
          alt: 'Intermodal container port terminal and maritime logistics network',
        }}
        crumbs={[{ label: 'Global Network' }]}
      />

      {/* Interactive Network Map */}
      <section className="section-pad bg-white border-b border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Trade Corridors"
            title="Every Trade Lane Runs Through Singapore"
            intro="Select a region below to highlight its listed markets and trace connections from our Singapore hub."
          />
          <div className="rounded-[8px] border border-[#193b5e] bg-[#102b46] p-4 sm:p-6 md:p-7 text-white shadow-[var(--shadow)]">
            <TradeMap idPrefix="global-network-map" />
          </div>
        </div>
      </section>

      {/* Regional Breakdown */}
      <section className="section-pad bg-[#eef4f8] border-b border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Regional Coverage"
            title="Five Regions, Eleven Listed Markets"
            intro="Established buyer and producer corridors coordinated through URMPL in Singapore."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((region, idx) => {
              const regionMarkets = MARKETS.filter((m) => m.region === region.id);
              return (
                <Reveal
                  key={region.id}
                  delay={(idx % 3) * 70}
                  className="flex flex-col justify-between rounded-[6px] border border-[#dce4ed] bg-white p-6"
                >
                  <div>
                    <span className="font-[family-name:var(--font-head)] text-[12px] font-extrabold tracking-[0.1em] text-[#1765d1] tabular">
                      REGION 0{region.order}
                    </span>
                    <h3 className="mt-1.5 text-[20px] font-bold text-[#171b22]">{region.name}</h3>
                    <p className="mt-2.5 text-[14px] leading-[1.62] text-[#5c6672]">
                      {region.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#e5e9ee] pt-4 flex flex-wrap gap-2">
                    {regionMarkets.map((m) => (
                      <span
                        key={m.id}
                        className={`rounded-[3px] px-2.5 py-1 text-[12.5px] font-semibold ${
                          m.type === 'hub'
                            ? 'bg-[#1765d1] text-white'
                            : 'bg-[#e8f0fb] text-[#102b46]'
                        }`}
                      >
                        {m.name}
                        {m.type === 'hub' ? ' (Hub)' : ''}
                      </span>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Singapore Hub Spotlight */}
      <section className="section-pad bg-white border-b border-[#e5e9ee]">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <div className="overflow-hidden rounded-[6px] border border-[#dce4ed] bg-[#102b46] shadow-[var(--shadow)]">
              <img
                src="/images/port-city-blue-hour-2000.webp"
                alt="Singapore commercial port skyline"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6 space-y-5">
            <p className="eyebrow">Singapore Hub</p>
            <h2>Where Every Trade Is Coordinated</h2>
            <p className="text-[15.5px] leading-[1.7] text-[#39424e]">
              United Raw Material Pte. Ltd. is registered and headquartered at Vertex in Singapore,
              providing centralized contract execution, documentation review, and time-zone
              coordination between producers and industrial buyers.
            </p>
            <ul className="space-y-3 text-[14.5px] text-[#39424e] list-none p-0 m-0">
              <li className="flex items-start gap-2.5">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#1765d1]" aria-hidden="true" />
                <span>{COMPANY.addressShort}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe size={17} className="shrink-0 text-[#1765d1]" aria-hidden="true" />
                <span className="tabular">{COMPANY.coordinates}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={17} className="shrink-0 text-[#1765d1]" aria-hidden="true" />
                <a href={COMPANY.phoneHref} className="font-semibold text-[#102b46] hover:text-[#1765d1]">
                  {COMPANY.phone}
                </a>
              </li>
            </ul>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <Link to="/request-quote" className="btn btn--primary">
                Request a Quote <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn--outline">
                Contact Singapore Office
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Network Principles */}
      <section className="section-pad bg-[#eef4f8]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="In Practice"
            title="What Our Network Means for Buyers & Producers"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {NETWORK_PRINCIPLES.map((p, idx) => (
              <Reveal
                key={p.title}
                delay={idx * 70}
                className="rounded-[6px] border border-[#dce4ed] bg-white p-6"
              >
                <span className="font-[family-name:var(--font-head)] text-[13px] font-extrabold text-[#1765d1] tabular">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-[17.5px] font-bold text-[#171b22]">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.62] text-[#5c6672]">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
