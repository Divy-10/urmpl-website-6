import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { EnquiryForm } from '@/components/EnquiryForm';

export function Contact() {
  usePageMeta(
    'Contact Us',
    'Contact United Raw Material Pte. Ltd. (URMPL) at 33 Ubi Avenue 3, #05-32 Vertex, Singapore 408868 or call +65 6323 1721.',
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Our Singapore Desk"
        intro="Whether you are sourcing textile yarns, petrochemicals, or industrial commodities, our Singapore office is the direct place to start."
        crumbs={[{ label: 'Contact' }]}
        compact
      />

      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Office Details */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[4px] border border-[#e6eaef] bg-[#f8fafc] p-6 divide-y divide-[#e6eaef]">
              <div className="pb-5">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                  Singapore Office
                </p>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#18202c]">
                  {COMPANY.addressLines[0]}
                  <br />
                  {COMPANY.addressLines[1]}
                  <br />
                  {COMPANY.city} {COMPANY.postalCode}
                </p>
                <a
                  href={COMPANY.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#175cd3] hover:underline"
                >
                  Open in Google Maps <ExternalLink size={12} />
                </a>
              </div>

              <div className="py-5">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                  Telephone
                </p>
                <a
                  href={COMPANY.phoneHref}
                  className="mt-1.5 block font-[family-name:var(--font-head)] text-[18px] font-bold text-[#0d2238] hover:text-[#175cd3] tabular"
                >
                  {COMPANY.phone}
                </a>
              </div>

              <div className="pt-5">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#626e7d]">
                  Registration
                </p>
                <p className="mt-1.5 text-[14px] text-[#434e5c]">
                  {COMPANY.legalName}
                  <br />
                  <span className="tabular">UEN {COMPANY.uen}</span> · Est. {COMPANY.established}
                </p>
              </div>
            </div>

            <div className="rounded-[4px] border border-[#e6eaef] bg-white p-6 space-y-3">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#175cd3]">
                Product Quotation
              </p>
              <h3 className="text-[17px] font-semibold text-[#0d2238]">
                Have Grade &amp; Port Details Ready?
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-[#5b6674]">
                Use our Request a Quote form to specify product grade, quantity, Incoterms, and
                shipment window.
              </p>
              <Link to="/request-quote" className="btn btn--outline btn--sm w-full">
                Open Quote Form <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="mb-6">
              <p className="eyebrow">Send a Message</p>
              <h2>Write to Our Singapore Desk</h2>
              <p className="mt-1.5 text-[15px] text-[#5b6674]">
                For general commercial enquiries, producer introductions, or trade documentation
                questions.
              </p>
            </div>
            <EnquiryForm mode="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
