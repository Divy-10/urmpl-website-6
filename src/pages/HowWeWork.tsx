import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { TRADE_MODELS } from '@/data/company';
import { ENQUIRY_CHECKLIST, PROCESS_STAGES } from '@/data/content';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';

export function HowWeWork() {
  usePageMeta(
    'How We Work',
    'URMPL five-stage trading and indenting process — from sourcing and quality verification to commercial coordination, logistics, and delivery.',
  );

  const [activeStage, setActiveStage] = useState(0);
  const current = PROCESS_STAGES[activeStage];

  return (
    <>
      <PageHero
        eyebrow="How We Work"
        title="From Requirement to Reliable Delivery"
        intro="Every trade follows five structured stages — sourcing, quality verification, commercial coordination, shipping execution, and delivery follow-through — managed from Singapore."
        crumbs={[{ label: 'How We Work' }]}
      />

      {/* Five-Stage Execution Process */}
      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow">Five-Stage Sequence</p>
            <h2>One Accountable Desk Throughout the Trade</h2>
            <ol className="mt-6 divide-y divide-[#e6eaef] border-y border-[#e6eaef] list-none p-0 m-0">
              {PROCESS_STAGES.map((stage, idx) => {
                const selected = idx === activeStage;
                return (
                  <li key={stage.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      aria-current={selected ? 'step' : undefined}
                      className={`w-full py-3.5 px-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer bg-transparent border-0 ${
                        selected
                          ? 'bg-[#f8fafc] border-l-2 border-l-[#175cd3]'
                          : 'hover:bg-[#f8fafc]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-[12px] font-bold tabular ${
                            selected ? 'text-[#175cd3]' : 'text-[#626e7d]'
                          }`}
                        >
                          0{stage.step}
                        </span>
                        <span
                          className={`text-[15.5px] font-semibold ${
                            selected ? 'text-[#0d2238]' : 'text-[#434e5c]'
                          }`}
                        >
                          {stage.title}
                        </span>
                      </span>
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className={selected ? 'text-[#175cd3]' : 'text-[#cfd7e2]'}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-[4px] border border-[#e6eaef] bg-[#f8fafc] p-6 md:p-8">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#175cd3] tabular">
                Stage 0{current.step} of 0{PROCESS_STAGES.length}
              </p>
              <h3 className="mt-1.5 text-[22px] font-bold text-[#0d2238]">{current.title}</h3>
              <p className="mt-2.5 text-[15.5px] font-medium leading-[1.65] text-[#18202c]">
                {current.summary}
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5b6674]">{current.detail}</p>
            </div>

            <div className="overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
              <img
                src="/images/container-yard-aerial-2000.webp"
                alt="Maritime container port loading coordinated through Singapore"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trading vs Indenting Side-by-Side Comparison */}
      <section className="section-pad bg-[#f8fafc] border-b border-[#e6eaef]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Contracting Models"
            title="Trading & Indenting"
            intro="Whether URMPL contracts as principal counterparty or as indenter depends on your procurement and financing requirements."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRADE_MODELS.map((m) => (
              <div
                key={m.id}
                className="rounded-[4px] border border-[#e6eaef] bg-white p-6 md:p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#175cd3]">
                    {m.kicker}
                  </p>
                  <h3 className="mt-1 text-[21px] font-bold text-[#0d2238]">{m.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-[#434e5c]">{m.summary}</p>
                  <ul className="mt-5 space-y-2.5 list-none p-0 m-0">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-[14px] text-[#434e5c]">
                        <Check size={16} className="mt-0.5 shrink-0 text-[#175cd3]" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-6 border-t border-[#e6eaef] pt-3.5 text-[12.5px] text-[#626e7d]">
                  {m.chipLabel}: <strong className="text-[#0d2238]">{m.chipValue}</strong>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Preparation Checklist */}
      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
            <img
              src="/images/yard-2400.webp"
              alt="Container yard and maritime loading equipment"
              loading="eager"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="eyebrow">Before You Enquire</p>
            <h2>What to Include in Your Sourcing Enquiry</h2>
            <p className="text-[15px] text-[#5b6674]">
              A structured enquiry enables our Singapore trading desk to evaluate origin options and
              shipping windows efficiently.
            </p>
            <ul className="space-y-2.5 pt-1 list-none p-0 m-0">
              {ENQUIRY_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#434e5c]">
                  <Check size={16} className="mt-0.5 shrink-0 text-[#175cd3]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link to="/request-quote" className="btn btn--primary">
                Request a Quote <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
