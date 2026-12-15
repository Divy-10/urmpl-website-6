import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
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
    <section className="relative overflow-hidden bg-[#102b46] py-16 md:py-20 text-white">
      <img
        src="/images/port-city-blue-hour-2000.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a1d31]/95 via-[#102b46]/90 to-[#102b46]/80"
      />
      <div className="container-corporate relative z-10">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[640px]">
            <p className="eyebrow eyebrow--light">{eyebrow}</p>
            <h2 className="text-white">{title}</h2>
            <p className="mt-3.5 text-[16px] leading-[1.68] text-[#c7d6e6]">{text}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to={primaryTo} className="btn btn--primary">
              {primaryLabel} <ArrowRight size={16} />
            </Link>
            <Link to={secondaryTo} className="btn btn--ghost-light">
              {secondaryLabel}
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-2 px-3 py-2 text-[14px] font-semibold text-white/90 hover:text-white"
            >
              <Phone size={15} aria-hidden="true" />
              {COMPANY.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
