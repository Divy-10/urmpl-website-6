import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { TRADE_MODELS } from '@/data/company';
import { ENQUIRY_CHECKLIST } from '@/data/content';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ProcessTimeline } from '@/components/ProcessTimeline';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Motion';

export function HowWeWork() {
  usePageMeta(
    'How We Work',
    'URMPL five-stage trading and indenting process — from sourcing and quality verification to commercial coordination, logistics, and delivery.',
  );

  const [modelIdx, setModelIdx] = useState(0);
  const currentModel = TRADE_MODELS[modelIdx];

  return (
    <>
      <PageHero
        eyebrow="How We Work"
        title="From Requirement to Reliable Supply"
        intro="Every trade follows five structured stages — sourcing, quality verification, commercial coordination, logistics, and delivery follow-through — managed from Singapore."
        image={{
          src: '/images/stack-1400.webp',
          alt: 'Organized intermodal cargo containers ready for maritime shipment',
        }}
        crumbs={[{ label: 'How We Work' }]}
      />

      {/* Five-Stage Animated Process */}
      <section className="section-pad bg-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Execution Sequence"
            title="Five Stages, One Accountable Desk"
            intro="Click any stage below to review the commercial and logistical checks carried out by our Singapore office."
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* Interactive Trading vs Indenting Switcher (Demo 4 PagedSlider refined) */}
      <section className="section-pad bg-[#eef4f8] border-y border-[#e5e9ee]">
        <div className="container-corporate">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[620px]">
              <p className="eyebrow">Contracting Models</p>
              <h2>Two Ways We Take Part in a Trade</h2>
              <p className="mt-3 text-[16px] leading-[1.68] text-[#5c6672]">
                Whether you contract directly with URMPL or directly with the producer through our
                indenting desk depends on your procurement and financing structure.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setModelIdx((i) => (i === 0 ? 1 : 0))}
                aria-label="Previous trade model"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#cdd6e0] bg-white text-[#102b46] hover:border-[#1765d1] hover:text-[#1765d1] transition-colors cursor-pointer"
              >
                <ArrowLeft size={18} />
              </button>
              <span className="font-[family-name:var(--font-head)] text-[14px] font-bold text-[#102b46] tabular">
                0{modelIdx + 1} / 0{TRADE_MODELS.length}
              </span>
              <button
                type="button"
                onClick={() => setModelIdx((i) => (i === 0 ? 1 : 0))}
                aria-label="Next trade model"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1765d1] bg-[#1765d1] text-white hover:bg-[#1257b8] transition-colors cursor-pointer"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 rounded-[6px] border border-[#dce4ed] bg-white p-6 md:p-9 lg:grid-cols-12 lg:items-center shadow-[var(--shadow-sm)]">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex gap-2 mb-2">
                {TRADE_MODELS.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModelIdx(idx)}
                    className={`rounded-[4px] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                      modelIdx === idx
                        ? 'border-[#1765d1] bg-[#1765d1] text-white'
                        : 'border-[#dce4ed] bg-[#f6f9fc] text-[#39424e] hover:border-[#1765d1]'
                    }`}
                  >
                    {m.kicker}: {m.title}
                  </button>
                ))}
              </div>
              <h3 className="text-[24px] font-extrabold text-[#102b46]">{currentModel.title}</h3>
              <p className="text-[15.5px] leading-[1.7] text-[#39424e]">{currentModel.summary}</p>
              <ul className="space-y-2.5 pt-2 list-none p-0 m-0">
                {currentModel.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-[14.5px] text-[#39424e]">
                    <Check size={17} className="mt-0.5 shrink-0 text-[#1765d1]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 relative overflow-hidden rounded-[6px] border border-[#e5e9ee]">
              <img
                src={currentModel.image}
                alt={`${currentModel.title} maritime logistics`}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 rounded-[4px] bg-white/95 px-3.5 py-2 shadow-sm">
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#5c6672]">
                  {currentModel.chipLabel}
                </span>
                <strong className="text-[13.5px] text-[#102b46]">{currentModel.chipValue}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Preparation Checklist */}
      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <img
              src="/images/yard-2400.webp"
              alt="Container yard and maritime loading equipment"
              loading="lazy"
              className="aspect-[16/10] w-full rounded-[6px] border border-[#e5e9ee] object-cover"
            />
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6 space-y-4">
            <p className="eyebrow">Before You Enquire</p>
            <h2>What to Include in Your Sourcing Enquiry</h2>
            <p className="text-[15.5px] text-[#5c6672]">
              A structured enquiry enables our trading desk to respond quickly with accurate origin
              options and shipping windows.
            </p>
            <ul className="space-y-3 pt-2 list-none p-0 m-0">
              {ENQUIRY_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-[#39424e]">
                  <Check size={17} className="mt-0.5 shrink-0 text-[#1765d1]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3">
              <Link to="/request-quote" className="btn btn--primary">
                Request a Quote <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
