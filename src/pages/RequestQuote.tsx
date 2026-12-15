import { Link, useSearchParams } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { ENQUIRY_CHECKLIST } from '@/data/content';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Reveal } from '@/components/Motion';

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
          <aside className="lg:col-span-4 space-y-5">
            <Reveal className="rounded-[6px] border border-[#e5e9ee] bg-[#f6f9fc] p-6">
              <h2 className="text-[18px] font-bold text-[#102b46]">
                {isCallback ? 'Prefer to Call Directly?' : 'What to Include'}
              </h2>
              {isCallback ? (
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#39424e]">
                  Speak directly with our Singapore office during business hours on{' '}
                  <a href={COMPANY.phoneHref} className="font-bold text-[#1765d1] hover:underline">
                    {COMPANY.phone}
                  </a>
                  .
                </p>
              ) : (
                <ul className="mt-4 space-y-3 list-none p-0 m-0">
                  {ENQUIRY_CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.55] text-[#39424e]"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-[#1765d1]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Reveal>

            <Reveal
              delay={80}
              className="rounded-[6px] border border-[#e5e9ee] bg-white p-6 space-y-2.5"
            >
              <div className="flex items-center gap-2.5 text-[#1765d1]">
                <Phone size={18} aria-hidden="true" />
                <span className="text-[12px] font-bold uppercase tracking-[0.08em]">
                  Singapore Desk
                </span>
              </div>
              <a
                href={COMPANY.phoneHref}
                className="block font-[family-name:var(--font-head)] text-[20px] font-extrabold text-[#102b46] hover:text-[#1765d1]"
              >
                {COMPANY.phone}
              </a>
              <p className="text-[13.5px] text-[#5c6672]">{COMPANY.addressShort}</p>
            </Reveal>

            <div className="pt-1">
              {isCallback ? (
                <Link
                  to="/request-quote"
                  className="text-[14px] font-semibold text-[#1765d1] hover:underline"
                >
                  Switch to Full Product Quote Form →
                </Link>
              ) : (
                <Link
                  to="/request-quote?type=callback"
                  className="text-[14px] font-semibold text-[#1765d1] hover:underline"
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
