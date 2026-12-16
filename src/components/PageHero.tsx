import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ImageAsset } from '@/data/catalog';
import { HeroTextReveal } from './Motion';

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  image?: ImageAsset;
  crumbs?: Array<{ label: string; to?: string }>;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section
      className={`border-b border-[#e6eaef] bg-[#f8fafc] ${
        compact ? 'py-9 md:py-12' : 'py-11 md:py-16'
      }`}
    >
      <div className="container-corporate">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#626e7d] list-none p-0 m-0">
              <li>
                <Link to="/" className="hover:text-[#175cd3] transition-colors">
                  Home
                </Link>
              </li>
              {crumbs.map((c, idx) => (
                <Fragment key={c.label}>
                  <ChevronRight size={13} aria-hidden="true" className="opacity-60" />
                  <li>
                    {c.to && idx < crumbs.length - 1 ? (
                      <Link to={c.to} className="hover:text-[#175cd3] transition-colors">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-semibold text-[#0d2238]">
                        {c.label}
                      </span>
                    )}
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-[680px]">
          {eyebrow && (
            <HeroTextReveal delay={0.02}>
              <p className="eyebrow">{eyebrow}</p>
            </HeroTextReveal>
          )}
          <HeroTextReveal delay={0.06}>
            <h1>{title}</h1>
          </HeroTextReveal>
          {intro && (
            <HeroTextReveal delay={0.1}>
              <p className="mt-3.5 text-[16px] leading-[1.7] text-[#434e5c]">{intro}</p>
            </HeroTextReveal>
          )}
          {children && (
            <HeroTextReveal delay={0.14}>
              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">{children}</div>
            </HeroTextReveal>
          )}
        </div>
      </div>
    </section>
  );
}
