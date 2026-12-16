import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY } from '@/data/company';

export function CtaBand({
  eyebrow = 'Enquiries · Singapore Desk',
  title = 'Ready to discuss your raw material requirement?',
  text = 'Share your product grade, indicative volume, and destination port for review by our Singapore desk.',
  primaryLabel = 'Request a Quote',
  primaryTo = '/request-quote',
  secondaryLabel,
  secondaryTo,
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
    <section className="section-pad--tight border-t border-[#e6eaef] bg-white">
      <div className="container-corporate flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[600px]">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="mt-2.5 text-[15.5px] leading-[1.68] text-[#5b6674]">{text}</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
          <Link to={primaryTo} className="btn btn--primary">
            {primaryLabel} <ArrowRight size={15} />
          </Link>
          {secondaryLabel && secondaryTo ? (
            <Link to={secondaryTo} className="btn btn--outline">
              {secondaryLabel}
            </Link>
          ) : (
            <a
              href={COMPANY.phoneHref}
              className="text-[14px] font-semibold text-[#0d2238] hover:text-[#175cd3] transition-colors tabular whitespace-nowrap text-center"
            >
              {COMPANY.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
