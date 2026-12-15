import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { CAREERS_THEMES } from '@/data/company';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
import { Reveal } from '@/components/Motion';

export function Careers() {
  usePageMeta(
    'Careers',
    'Careers at United Raw Material Pte. Ltd. (URMPL) in Singapore — international commodity trading and indenting.',
  );

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="A Career in International Commodity Trade"
        intro="United Raw Material Pte. Ltd. is a Singapore trading and indenting house connecting industrial raw material producers with manufacturers across Asia, Europe, and North America."
        image={{
          src: '/images/port-city-blue-hour-2000.webp',
          alt: 'Singapore port skyline',
        }}
        crumbs={[{ label: 'Careers' }]}
      />

      <section className="section-pad bg-white">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Working at URMPL"
            title="What the Work Involves"
            intro="Our Singapore office coordinates physical raw material trades across time zones, technical specifications, and maritime shipping lanes."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CAREERS_THEMES.map((t, idx) => (
              <Reveal
                key={t.title}
                delay={idx * 70}
                className="rounded-[6px] border border-[#e5e9ee] bg-[#fafcfe] p-6"
              >
                <span className="font-[family-name:var(--font-head)] text-[13px] font-extrabold text-[#1765d1] tabular">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-[17.5px] font-bold text-[#171b22]">{t.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.62] text-[#5c6672]">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad--tight bg-[#eef4f8] border-y border-[#e5e9ee]">
        <div className="container-corporate flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[640px]">
            <p className="eyebrow">Current Openings</p>
            <h2>Open Positions</h2>
            <p className="mt-3 inline-flex items-center gap-2.5 rounded-[4px] border border-[#dce4ed] bg-white px-4 py-3 text-[14.5px] font-medium text-[#39424e]">
              <Info size={17} className="shrink-0 text-[#1765d1]" aria-hidden="true" />
              No open roles are listed at the moment. You are welcome to introduce yourself via our
              Contact page.
            </p>
          </div>
          <Link to="/contact" className="btn btn--navy shrink-0">
            Contact URMPL <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <CtaBand
        eyebrow="Work With Us"
        title="Interested in URMPL?"
        text="Reach out to our Singapore office for commercial enquiries or general introductions."
        primaryLabel="Contact URMPL"
        primaryTo="/contact"
        secondaryLabel="About URMPL"
        secondaryTo="/about"
      />
    </>
  );
}
