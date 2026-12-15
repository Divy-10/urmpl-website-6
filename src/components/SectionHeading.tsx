import type { ReactNode } from 'react';
import { Reveal } from './Motion';

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  aside,
  className = '',
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  light?: boolean;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={`mb-11 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-[660px]">
        {eyebrow && (
          <p className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>{eyebrow}</p>
        )}
        <h2 className={light ? 'text-white' : 'text-[#171b22]'}>{title}</h2>
        {intro && (
          <p
            className={`mt-3.5 text-[16px] leading-[1.68] ${
              light ? 'text-[#c3d3e4]' : 'text-[#5c6672]'
            }`}
          >
            {intro}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </Reveal>
  );
}
