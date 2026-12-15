import { COMPANY } from '@/data/company';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';

export function PrivacyPolicy() {
  usePageMeta(
    'Privacy Policy',
    'Privacy Policy notice for United Raw Material Pte. Ltd. (URMPL) Demo 6 corporate website.',
  );

  return (
    <>
      <PageHero
        eyebrow="Legal Notice"
        title="Privacy Policy"
        intro="Information handling notice for the URMPL corporate website presentation concept."
        crumbs={[{ label: 'Privacy Policy' }]}
        compact
      />

      <section className="section-pad bg-white">
        <div className="container-corporate max-w-[820px] space-y-8 text-[15px] leading-[1.75] text-[#39424e]">
          <div className="rounded-[6px] border border-[#c7dff7] bg-[#eef4f8] p-5 text-[#102b46]">
            <strong>Presentation Demo Notice:</strong> This website (Demo 6) is an isolated
            corporate presentation build for {COMPANY.legalName}. Forms operate in validation-only
            demo mode, no personal data is transmitted or stored, and no tracking cookies are set.
          </div>

          <section className="space-y-2.5">
            <h2 className="text-[21px]">1. Organization Details</h2>
            <p>
              {COMPANY.legalName} (UEN {COMPANY.uen}) is incorporated in Singapore with its
              registered office at {COMPANY.addressShort}.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-[21px]">2. Business Enquiry Information</h2>
            <p>
              When connected to a production enquiry workflow, contact details and material
              specifications provided by commercial counterparties are used solely to review product
              availability, prepare quotations, and coordinate trade documentation.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-[21px]">3. Final Legal Text</h2>
            <p>
              This policy text is a placeholder structure pending final legal approval by{' '}
              {COMPANY.legalName}. Questions regarding privacy or data handling can be directed to
              our Singapore office on{' '}
              <a href={COMPANY.phoneHref} className="font-semibold text-[#1765d1] underline">
                {COMPANY.phone}
              </a>
              .
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

export function TermsConditions() {
  usePageMeta(
    'Terms & Conditions',
    'Terms and Conditions notice for United Raw Material Pte. Ltd. (URMPL) Demo 6 corporate website.',
  );

  return (
    <>
      <PageHero
        eyebrow="Legal Notice"
        title="Terms & Conditions"
        intro="General terms governing use of the URMPL corporate presentation website."
        crumbs={[{ label: 'Terms & Conditions' }]}
        compact
      />

      <section className="section-pad bg-white">
        <div className="container-corporate max-w-[820px] space-y-8 text-[15px] leading-[1.75] text-[#39424e]">
          <div className="rounded-[6px] border border-[#c7dff7] bg-[#eef4f8] p-5 text-[#102b46]">
            <strong>Presentation Demo Notice:</strong> This site is a presentation concept created
            for {COMPANY.legalName}. Commercial offers, grades, Incoterms, and delivery schedules
            are established exclusively by written contract.
          </div>

          <section className="space-y-2.5">
            <h2 className="text-[21px]">1. Informational Purpose Only</h2>
            <p>
              Product descriptions, commodity listings, and trade notes published on this website
              are provided for general corporate introduction. They do not constitute a binding
              commercial offer, specification warranty, or commitment of stock availability.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-[21px]">2. Illustrative Imagery &amp; Network Links</h2>
            <p>
              Industrial photographs and visual network maps are illustrative representations of
              URMPL’s operating sectors and listed trade corridors — not live vessel tracking or
              facility ownership claims.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-[21px]">3. Governing Contact</h2>
            <p>
              All formal commercial contracts and trade terms are coordinated from{' '}
              {COMPANY.legalName}, {COMPANY.addressShort} (Tel:{' '}
              <a href={COMPANY.phoneHref} className="font-semibold text-[#1765d1] underline">
                {COMPANY.phone}
              </a>
              ).
            </p>
          </section>
        </div>
      </section>
    </>
  );
}
