import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { MARKETS, NETWORK_PRINCIPLES, REGIONS } from '@/data/network';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
import { TradeMap } from '@/components/TradeMap';

export function GlobalNetwork() {
  usePageMeta(
    'Global Network',
    'URMPL connects producers and industrial buyers across Southeast Asia, South Asia, East Asia, Europe, and North America from its Singapore hub.',
  );

  return (
    <>
      <PageHero
        eyebrow="Global Presence"
        title="Connected to Markets. Anchored in Singapore."
        intro="From one headquarters in Singapore, URMPL coordinates international trading and indenting relationships across five world regions and eleven listed markets."
        crumbs={[{ label: 'Global Network' }]}
      />

      {/* Interactive Light Network Map */}
      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Trade Corridors"
            title="Every Trade Lane Runs Through Singapore"
            intro="Filter by region below to inspect listed markets connected from our Singapore hub."
          />
          <TradeMap theme="light" idPrefix="global-network-map" />
        </div>
      </section>

      {/* Regional Breakdown (Clean Directory Table Style) */}
      <section className="section-pad bg-[#f8fafc] border-b border-[#e6eaef]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Regional Coverage"
            title="Five Regions, Eleven Listed Markets"
            intro="Established buyer and producer corridors coordinated through URMPL in Singapore."
          />

          <div className="divide-y divide-[#e6eaef] border-y border-[#e6eaef] bg-white rounded-[4px] border-x px-6">
            {REGIONS.map((region) => {
              const regionMarkets = MARKETS.filter((m) => m.region === region.id);
              return (
                <div
                  key={region.id}
                  className="py-6 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-3">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#175cd3] tabular">
                      Region 0{region.order}
                    </span>
                    <h3 className="mt-0.5 text-[18px] font-semibold text-[#0d2238]">{region.name}</h3>
                  </div>

                  <p className="md:col-span-5 text-[14px] leading-[1.6] text-[#5b6674]">
                    {region.description}
                  </p>

                  <div className="md:col-span-4 flex flex-wrap gap-2 md:justify-end">
                    {regionMarkets.map((m) => (
                      <span
                        key={m.id}
                        className={`rounded-[3px] px-2.5 py-1 text-[12.5px] font-medium ${
                          m.type === 'hub'
                            ? 'bg-[#0d2238] text-white'
                            : 'bg-[#f3f6f9] text-[#0d2238] border border-[#e6eaef]'
                        }`}
                      >
                        {m.name}
                        {m.type === 'hub' ? ' (Hub)' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Singapore Hub & Network Principles */}
      <section className="section-pad bg-white">
        <div className="container-corporate space-y-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
              <img
                src="/images/port-city-blue-hour-2000.webp"
                alt="Singapore commercial port skyline"
                loading="eager"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="eyebrow">Singapore Hub</p>
              <h2>Where Every Trade Is Coordinated</h2>
              <p className="text-[15px] leading-[1.7] text-[#434e5c]">
                Registered and headquartered at Vertex in Singapore, URMPL provides centralized
                contract execution, documentation verification, and time-zone coordination between
                producers and buyers.
              </p>
              <dl className="divide-y divide-[#e6eaef] border-y border-[#e6eaef] text-[14px]">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#626e7d]">Office</dt>
                  <dd className="font-medium text-[#0d2238] text-right">{COMPANY.addressShort}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#626e7d]">Coordinates</dt>
                  <dd className="tabular text-[#0d2238] text-right">{COMPANY.coordinates}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#626e7d]">Telephone</dt>
                  <dd className="text-right">
                    <a href={COMPANY.phoneHref} className="font-semibold text-[#175cd3] hover:underline">
                      {COMPANY.phone}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link to="/request-quote" className="btn btn--primary">
                  Request a Quote <ArrowRight size={15} />
                </Link>
                <Link to="/contact" className="link-arrow justify-center sm:justify-start">
                  Contact Singapore Office <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-[#e6eaef] pt-12">
            <SectionHeading
              eyebrow="In Practice"
              title="What Our Network Means for Buyers & Producers"
            />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {NETWORK_PRINCIPLES.map((p, idx) => (
                <div key={p.title} className="border-t border-[#cfd7e2] pt-4">
                  <span className="text-[12px] font-semibold text-[#175cd3] tabular">0{idx + 1}</span>
                  <h3 className="mt-1.5 text-[17px] font-semibold text-[#0d2238]">{p.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.62] text-[#5b6674]">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
