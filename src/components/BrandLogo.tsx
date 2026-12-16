import { Link } from 'react-router-dom';
import { BRAND, COMPANY } from '@/data/company';

/**
 * Displays the official URMPL logo when BRAND.logoSrc is configured.
 * Otherwise renders a restrained institutional corporate wordmark.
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
      className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#175cd3]"
    >
      {BRAND.logoSrc ? (
        <img src={BRAND.logoSrc} alt={BRAND.logoAlt} className="h-9 w-auto" />
      ) : (
        <span className="flex flex-col leading-none">
          <span
            className={`font-[family-name:var(--font-head)] text-[22px] font-extrabold tracking-[0.04em] ${
              isLight ? 'text-white' : 'text-[#0d2238]'
            }`}
          >
            {COMPANY.shortName}
          </span>
          <span
            className={`mt-[4px] text-[10px] font-medium tracking-[0.05em] whitespace-nowrap max-[380px]:hidden ${
              isLight ? 'text-white/65' : 'text-[#64707d]'
            }`}
          >
            {COMPANY.legalName}
          </span>
        </span>
      )}
    </Link>
  );
}
