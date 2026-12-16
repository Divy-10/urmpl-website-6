import type { ReactNode } from 'react';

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
    <div className={`mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-[640px]">
        {eyebrow && (
          <p className={`eyebrow ${light ? 'eyebrow--light' : ''}`}>{eyebrow}</p>
        )}
        <h2 className={light ? 'text-white' : 'text-[#0d2238]'}>{title}</h2>
        {intro && (
          <p
            className={`mt-3 text-[15.5px] leading-[1.7] ${
              light ? 'text-[#c3d3e4]' : 'text-[#5b6674]'
            }`}
          >
            {intro}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
