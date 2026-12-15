import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ImageAsset } from '@/data/catalog';
import { HeroTextReveal } from './Motion';

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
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
  const hasImage = Boolean(image);
  return (
    <section
      className={`relative overflow-hidden border-b border-[#e5e9ee] ${
        hasImage ? 'bg-[#0e2640] text-white' : 'bg-[#f4f7fb] text-[#171b22]'
      } ${compact ? 'py-11 md:py-15' : 'py-14 md:py-20'}`}
    >
      {image && (
        <>
          <img
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 h-full w-full object-cover object-center hero-zoom"
            loading="eager"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#091c30]/96 via-[#0e2844]/88 to-[#0e2844]/62"
          />
        </>
      )}

      <div className="container-corporate relative z-10">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol
              className={`flex flex-wrap items-center gap-1.5 text-[13px] font-medium ${
                hasImage ? 'text-[#b8cde2]' : 'text-[#5c6672]'
              }`}
            >
              <li>
                <Link to="/" className={hasImage ? 'hover:text-white' : 'hover:text-[#1765d1]'}>
                  Home
                </Link>
              </li>
              {crumbs.map((c, idx) => (
                <Fragment key={c.label}>
                  <ChevronRight size={14} aria-hidden="true" className="opacity-65" />
                  <li>
                    {c.to && idx < crumbs.length - 1 ? (
                      <Link
                        to={c.to}
                        className={hasImage ? 'hover:text-white' : 'hover:text-[#1765d1]'}
                      >
                        {c.label}
                      </Link>
                    ) : (
                      <span
                        aria-current="page"
                        className={hasImage ? 'text-white font-semibold' : 'text-[#171b22] font-semibold'}
                      >
                        {c.label}
                      </span>
                    )}
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>
        )}

        <div className="max-w-[740px]">
          {eyebrow && (
            <HeroTextReveal delay={0.02}>
              <p className={`eyebrow ${hasImage ? 'eyebrow--light' : ''}`}>{eyebrow}</p>
            </HeroTextReveal>
          )}
          <HeroTextReveal delay={0.08}>
            <h1 className={hasImage ? 'text-white' : 'text-[#171b22]'}>{title}</h1>
          </HeroTextReveal>
          {intro && (
            <HeroTextReveal delay={0.14}>
              <p
                className={`mt-4 text-[16.5px] leading-[1.68] ${
                  hasImage ? 'text-[#d5e2ef]' : 'text-[#39424e]'
                }`}
              >
                {intro}
              </p>
            </HeroTextReveal>
          )}
          {children && (
            <HeroTextReveal delay={0.2}>
              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">{children}</div>
            </HeroTextReveal>
          )}
        </div>
      </div>
    </section>
  );
}
