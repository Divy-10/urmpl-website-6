import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { Reveal } from './Motion';

export function CtaBand({
  eyebrow = 'Commercial Desk · Singapore',
  title = 'Looking for a Reliable Trading Partner?',
  text = 'Share your required raw material grade, indicative quantity, and destination port. Our Singapore desk will review your requirement.',
  primaryLabel = 'Request a Quote',
  primaryTo = '/request-quote',
  secondaryLabel = 'Contact URMPL',
  secondaryTo = '/contact',
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}) {
  return (
    <section className="section-pad--tight border-t border-[#e5e9ee] bg-white">
      <div className="container-corporate">
        <Reveal className="grid grid-cols-1 gap-8 rounded-[8px] border border-[#dce5ef] bg-[#f6f9fc] p-7 md:p-10 lg:grid-cols-12 lg:items-center lg:px-12 lg:py-11">
          <div className="lg:col-span-7">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="text-[#102b46]">{title}</h2>
            <p className="mt-3 max-w-[600px] text-[15.5px] leading-[1.68] text-[#495565]">
              {text}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Link to={primaryTo} className="btn btn--primary">
                {primaryLabel} <ArrowRight size={16} />
              </Link>
              <Link to={secondaryTo} className="btn btn--outline">
                {secondaryLabel}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-[#495565] lg:justify-end">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-[#102b46] hover:text-[#1765d1] transition-colors"
              >
                <Phone size={15} className="text-[#1765d1]" aria-hidden="true" />
                <span className="tabular">{COMPANY.phone}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-[#5c6672]">
                <MapPin size={14} className="text-[#1765d1]" aria-hidden="true" />
                <span>{COMPANY.city} Desk</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
