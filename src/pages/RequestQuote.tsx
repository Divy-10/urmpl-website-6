import { Link, useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { ENQUIRY_CHECKLIST } from '@/data/content';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { EnquiryForm } from '@/components/EnquiryForm';

export function RequestQuote() {
  const [params] = useSearchParams();
  const isCallback = params.get('type') === 'callback';
  const productParam = params.get('product') ?? '';
  const verticalParam = params.get('vertical') ?? '';

  usePageMeta(
    isCallback ? 'Request a Callback' : 'Request a Quote',
    'Submit a raw material quotation request or callback request to United Raw Material Pte. Ltd. in Singapore.',
  );

  return (
    <>
      <PageHero
        eyebrow={isCallback ? 'Callback Request' : 'Request a Quote'}
        title={isCallback ? 'Request a Callback' : 'Tell Us Your Material Requirement'}
        intro={
          isCallback
            ? 'Share your telephone number and preferred timing, and our Singapore desk can call you back.'
            : 'Provide the product, grade, indicative volume, and destination port. Our Singapore trading desk reviews every specification directly.'
        }
        crumbs={[{ label: isCallback ? 'Request a Callback' : 'Request a Quote' }]}
        compact
      />

      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sidebar guidance */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[4px] border border-[#e6eaef] bg-[#f8fafc] p-6">
              <h2 className="text-[17px] font-semibold text-[#0d2238]">
                {isCallback ? 'Prefer to Call Directly?' : 'What to Include'}
              </h2>
              {isCallback ? (
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#434e5c]">
                  Speak directly with our Singapore office during business hours on{' '}
                  <a href={COMPANY.phoneHref} className="font-semibold text-[#175cd3] hover:underline">
                    {COMPANY.phone}
                  </a>
                  .
                </p>
              ) : (
                <ul className="mt-4 space-y-2.5 list-none p-0 m-0">
                  {ENQUIRY_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#434e5c]"
                    >
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-[#175cd3]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-[4px] border border-[#e6eaef] bg-white p-6 space-y-2">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                Singapore Desk
              </p>
              <a
                href={COMPANY.phoneHref}
                className="block font-[family-name:var(--font-head)] text-[19px] font-bold text-[#0d2238] hover:text-[#175cd3] tabular"
              >
                {COMPANY.phone}
              </a>
              <p className="text-[13px] text-[#5b6674]">{COMPANY.addressShort}</p>
            </div>

            <div>
              {isCallback ? (
                <Link
                  to="/request-quote"
                  className="text-[13.5px] font-semibold text-[#175cd3] hover:underline"
                >
                  Switch to Full Product Quote Form →
                </Link>
              ) : (
                <Link
                  to="/request-quote?type=callback"
                  className="text-[13.5px] font-semibold text-[#175cd3] hover:underline"
                >
                  Request a Phone Callback Instead →
                </Link>
              )}
            </div>
          </aside>

          {/* Main Form */}
          <div className="lg:col-span-8">
            <EnquiryForm
              key={isCallback ? 'callback' : `rfq-${productParam}-${verticalParam}`}
              mode={isCallback ? 'callback' : 'rfq'}
              preselectedProductRef={productParam}
              preselectedVertical={verticalParam}
            />
          </div>
        </div>
      </section>
    </>
  );
}
