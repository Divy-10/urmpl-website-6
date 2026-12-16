import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CAREERS_THEMES } from '@/data/company';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';

export function Careers() {
  usePageMeta(
    'Careers',
    'Careers at United Raw Material Pte. Ltd. (URMPL) in Singapore — international commodity trading and indenting.',
  );

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Working in International Commodity Trade"
        intro="United Raw Material Pte. Ltd. is a Singapore trading and indenting house connecting industrial raw material producers with manufacturers across Asia, Europe, and North America."
        crumbs={[
          { label: 'About Us', to: '/about' },
          { label: 'Careers' },
        ]}
      />

      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Working at URMPL"
            title="What the Work Involves"
            intro="Our Singapore office coordinates physical raw material trades across time zones, technical specifications, and maritime shipping lanes."
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {CAREERS_THEMES.map((t, idx) => (
              <div key={t.title} className="border-t border-[#e6eaef] pt-5">
                <span className="text-[12px] font-semibold text-[#175cd3] tabular">0{idx + 1}</span>
                <h3 className="mt-1.5 text-[17px] font-semibold text-[#0d2238]">{t.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.62] text-[#5b6674]">{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad--tight bg-[#f8fafc]">
        <div className="container-corporate flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[640px]">
            <p className="eyebrow">Current Openings</p>
            <h2>Open Positions</h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-[#434e5c]">
              No open roles are listed at the moment. You are welcome to introduce yourself via our
              Contact page.
            </p>
          </div>
          <Link to="/contact" className="btn btn--outline shrink-0">
            Contact URMPL <ArrowRight size={15} />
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
