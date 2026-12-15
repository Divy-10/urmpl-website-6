import { Link } from 'react-router-dom';
import { BRAND, COMPANY } from '@/data/company';

/**
 * Displays the official URMPL logo when BRAND.logoSrc is configured.
 * Otherwise renders the clean corporate wordmark matching Demo 5 without inventing a new mark.
 */
export function BrandLogo({
  variant = 'dark',
  onClick,
}: {
  variant?: 'dark' | 'light';
  onClick?: () => void;
}) {
  const isLight = variant === 'light';
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${COMPANY.shortName} — ${COMPANY.legalName} home`}
      className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#1765d1]"
    >
      {BRAND.logoSrc ? (
        <img src={BRAND.logoSrc} alt={BRAND.logoAlt} className="h-10 w-auto" />
      ) : (
        <span className="flex flex-col leading-none">
          <span
            className={`font-[family-name:var(--font-head)] text-[24px] font-extrabold tracking-[0.04em] ${
              isLight ? 'text-white' : 'text-[#102b46]'
            }`}
          >
            {COMPANY.shortName}
          </span>
          <span
            className={`mt-[5px] text-[10.5px] font-medium tracking-[0.06em] whitespace-nowrap max-[380px]:hidden ${
              isLight ? 'text-white/65' : 'text-[#5c6672]'
            }`}
          >
            {COMPANY.legalName}
          </span>
        </span>
      )}
    </Link>
  );
}
