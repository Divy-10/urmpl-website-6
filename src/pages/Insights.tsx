import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import { INSIGHTS, INSIGHT_STREAMS } from '@/data/content';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';

export function Insights() {
  usePageMeta(
    'Insights',
    'Practical notes on international raw material trading, indenting workflows, yarn parameters, and shipping documentation.',
  );

  const [params] = useSearchParams();
  const articleParam = params.get('article');
  const [filter, setFilter] = useState('All');
  const [openId, setOpenId] = useState<string>(articleParam || INSIGHTS[0].id);

  useEffect(() => {
    if (articleParam && INSIGHTS.some((a) => a.id === articleParam)) {
      setOpenId(articleParam);
      setFilter('All');
    }
  }, [articleParam]);

  const tags = ['All', ...new Set(INSIGHTS.map((a) => a.tag))];
  const filtered = INSIGHTS.filter((a) => filter === 'All' || a.tag === filter);

  return (
    <>
      <PageHero
        eyebrow="Insights & Trade Notes"
        title="Practical Notes on International Trade"
        intro="Background perspectives on sourcing, indenting workflows, technical specifications, and shipping documentation prepared for industrial buyers."
        crumbs={[
          { label: 'Global Presence', to: '/global-network' },
          { label: 'Insights' },
        ]}
      />

      {/* Filter & Clean Accordion Reader */}
      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4 space-y-5">
            <div>
              <p className="eyebrow">Topics</p>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter insights by topic">
                {tags.map((t) => {
                  const active = filter === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setFilter(t);
                        const first = INSIGHTS.find((a) => t === 'All' || a.tag === t);
                        if (first) setOpenId(first.id);
                      }}
                      className={`min-h-[38px] rounded-[4px] border px-3.5 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-[#175cd3] bg-[#175cd3] text-white'
                          : 'border-[#cfd7e2] bg-white text-[#434e5c] hover:border-[#0d2238]'
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="border-t border-[#e6eaef] pt-4 text-[13px] leading-[1.65] text-[#626e7d]">
              These trade notes provide general operational context only and do not constitute
              legal, financial, or customs advice.
            </p>
          </aside>

          <div className="lg:col-span-8 divide-y divide-[#e6eaef] border-y border-[#e6eaef]">
            {filtered.map((article) => {
              const isOpen = openId === article.id;
              return (
                <article key={article.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`insight-body-${article.id}`}
                    onClick={() => setOpenId(isOpen ? '' : article.id)}
                    className="flex w-full items-start justify-between gap-4 py-6 text-left bg-transparent border-0 cursor-pointer"
                  >
                    <div>
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#175cd3]">
                        {article.tag} · <span className="text-[#626e7d]">{article.readTime}</span>
                      </p>
                      <h2 className="mt-1.5 text-[19.5px] font-semibold text-[#0d2238]">
                        {article.title}
                      </h2>
                      <p className="mt-1.5 text-[14.5px] leading-[1.62] text-[#5b6674]">
                        {article.summary}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-[#cfd7e2] text-[#0d2238]"
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`insight-body-${article.id}`}
                      className="pb-6 space-y-3 text-[15px] leading-[1.74] text-[#434e5c]"
                    >
                      {article.body.map((para) => (
                        <p key={para.slice(0, 24)}>{para}</p>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Streams */}
      <section className="section-pad--tight bg-[#f8fafc]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Editorial Streams"
            title="Three Core Knowledge Areas"
            intro="Additional market notes and company notices are organised across these areas."
          />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {INSIGHT_STREAMS.map((s, idx) => (
              <div key={s.id} className="border-t border-[#cfd7e2] pt-4">
                <span className="text-[12px] font-semibold text-[#175cd3] tabular">0{idx + 1}</span>
                <h3 className="mt-1 text-[17px] font-semibold text-[#0d2238]">{s.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#5b6674]">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
