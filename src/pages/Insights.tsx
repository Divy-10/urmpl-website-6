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
        title="Practical Notes on International Raw Material Trade"
        intro="Background perspectives on sourcing, indenting workflows, technical specifications, and documentation — written for industrial buyers and partners."
        image={{
          src: '/images/polyester-filament-1800.webp',
          alt: 'Continuous polyester filament yarns in industrial production',
        }}
        crumbs={[{ label: 'Insights' }]}
      />

      {/* Filter & Accordion Reader */}
      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4 space-y-5">
            <div>
              <p className="eyebrow">Filter by Topic</p>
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
                      className={`min-h-[38px] rounded-[4px] border px-3.5 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-[#1765d1] bg-[#1765d1] text-white'
                          : 'border-[#d6dfe8] bg-white text-[#39424e] hover:border-[#1765d1]'
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[6px] border border-[#e5e9ee] bg-[#f6f9fc] p-5 text-[13.5px] leading-[1.6] text-[#5c6672]">
              These trade notes provide general operational context only and do not constitute
              legal, financial, or customs advice.
            </div>
          </aside>

          <div className="lg:col-span-8 space-y-4">
            {filtered.map((article) => {
              const isOpen = openId === article.id;
              return (
                <article
                  key={article.id}
                  className={`rounded-[6px] border transition-colors ${
                    isOpen ? 'border-[#1765d1] bg-white shadow-[var(--shadow-sm)]' : 'border-[#e5e9ee] bg-[#fafcfe]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`insight-body-${article.id}`}
                    onClick={() => setOpenId(isOpen ? '' : article.id)}
                    className="flex w-full items-start justify-between gap-4 p-6 text-left bg-transparent border-0 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-3 text-[12px] font-semibold">
                        <span className="rounded-[3px] bg-[#e8f0fb] px-2.5 py-0.5 text-[#1765d1]">
                          {article.tag}
                        </span>
                        <span className="text-[#5c6672]">{article.readTime}</span>
                      </div>
                      <h2 className="mt-2.5 text-[20px] font-bold text-[#171b22]">
                        {article.title}
                      </h2>
                      <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#5c6672]">
                        {article.summary}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#1765d1] bg-[#1765d1] text-white'
                          : 'border-[#d6dfe8] bg-white text-[#102b46]'
                      }`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={`insight-body-${article.id}`}
                      className="border-t border-[#eef2f6] px-6 pb-6 pt-4 space-y-3 text-[15px] leading-[1.72] text-[#39424e]"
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
      <section className="section-pad--tight bg-[#eef4f8] border-t border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Editorial Streams"
            title="Three Core Knowledge Areas"
            intro="Additional market updates and company notices will be published under these streams as confirmed by management."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {INSIGHT_STREAMS.map((s, idx) => (
              <div
                key={s.id}
                className="rounded-[6px] border border-[#dce4ed] bg-white p-6"
              >
                <span className="font-[family-name:var(--font-head)] text-[12px] font-extrabold text-[#1765d1] tabular">
                  0{idx + 1}
                </span>
                <h3 className="mt-1.5 text-[18px] font-bold text-[#171b22]">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5c6672]">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
