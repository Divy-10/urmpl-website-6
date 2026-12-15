import { Link } from 'react-router-dom';
import { ArrowRight, Building2, ExternalLink, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Reveal } from '@/components/Motion';

export function Contact() {
  usePageMeta(
    'Contact Us',
    'Contact United Raw Material Pte. Ltd. (URMPL) at 33 Ubi Avenue 3, #05-32 Vertex, Singapore 408868 or call +65 6323 1721.',
  );

  return (
    <>
      <PageHero
        eyebrow="Contact URMPL"
        title="Let’s Discuss Your Requirement"
        intro="Whether you are sourcing textile yarns, petrochemicals, or industrial commodities, our Singapore office is the direct place to start."
        crumbs={[{ label: 'Contact' }]}
        compact
      />

      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Office Details */}
          <div className="lg:col-span-4 space-y-5">
            <Reveal className="rounded-[6px] border border-[#e5e9ee] bg-[#f6f9fc] p-6 space-y-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#e8f0fb] text-[#1765d1]">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[17px] font-bold text-[#102b46]">Singapore Office</h2>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[#39424e]">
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
                    className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1765d1] hover:underline"
                  >
                    Open in Google Maps <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="border-t border-[#e5e9ee] pt-4 flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#e8f0fb] text-[#1765d1]">
                  <Phone size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[16px] font-bold text-[#102b46]">Telephone</h3>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-0.5 block font-[family-name:var(--font-head)] text-[18px] font-extrabold text-[#1765d1] hover:underline"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </div>

              <div className="border-t border-[#e5e9ee] pt-4 flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#e8f0fb] text-[#1765d1]">
                  <Building2 size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[16px] font-bold text-[#102b46]">Registration</h3>
                  <p className="mt-0.5 text-[14px] text-[#39424e]">
                    {COMPANY.legalName}
                    <br />
                    <span className="tabular">UEN {COMPANY.uen}</span> · Est. {COMPANY.established}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={80}
              className="rounded-[6px] border border-[#dce5ef] bg-[#102b46] p-6 text-white space-y-3"
            >
              <p className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#7bc7ff]">
                Product Quotation
              </p>
              <h3 className="text-[18px] font-bold text-white">Have Grade &amp; Port Details Ready?</h3>
              <p className="text-[13.5px] leading-[1.6] text-[#c7d6e6]">
                Use our dedicated Request a Quote form to specify product grade, volume, Incoterms,
                and shipment window.
              </p>
              <Link to="/request-quote" className="btn btn--primary btn--sm w-full mt-2">
                Open Quote Form <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <div className="mb-6">
              <p className="eyebrow">Send a Message</p>
              <h2>Write to Our Singapore Desk</h2>
              <p className="mt-2 text-[15px] text-[#5c6672]">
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
