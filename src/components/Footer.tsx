import { Link } from 'react-router-dom';
import { Building2, ExternalLink, MapPin, Phone } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { VERTICALS } from '@/data/catalog';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0d2238] text-[#b8c8d8]">
      <div className="container-corporate py-14 md:py-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand column */}
        <div className="lg:col-span-4">
          <BrandLogo variant="light" />
          <p className="mt-4 max-w-[340px] text-[14px] leading-[1.7] text-[#a9bdd1]">
            United Raw Material Pte. Ltd. is a Singapore-based international trading and indenting
            company, established in 2006, connecting global producers with industrial buyers.
          </p>
          <a
            href={COMPANY.linkedInHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>LinkedIn</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>

        {/* Company */}
        <div className="lg:col-span-2">
          <h4 className="font-[family-name:var(--font-head)] text-[12px] font-bold uppercase tracking-[0.12em] text-white mb-4">
            Company
          </h4>
          <ul className="space-y-2.5 text-[14px] list-none p-0 m-0">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/industries" className="hover:text-white transition-colors">Industries</Link></li>
            <li><Link to="/global-network" className="hover:text-white transition-colors">Global Network</Link></li>
            <li><Link to="/how-we-work" className="hover:text-white transition-colors">How We Work</Link></li>
            <li><Link to="/insights" className="hover:text-white transition-colors">Insights</Link></li>
            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Verticals */}
        <div className="lg:col-span-3">
          <h4 className="font-[family-name:var(--font-head)] text-[12px] font-bold uppercase tracking-[0.12em] text-white mb-4">
            Business Verticals
          </h4>
          <ul className="space-y-2.5 text-[14px] list-none p-0 m-0">
            <li><Link to="/products" className="hover:text-white transition-colors">All Products &amp; Search</Link></li>
            {VERTICALS.map((v) => (
              <li key={v.id}>
                <Link to={`/products/${v.slug}`} className="hover:text-white transition-colors">
                  {v.name}
                </Link>
              </li>
            ))}
            <li><Link to="/request-quote" className="text-[#7bc7ff] hover:text-white transition-colors font-medium">Request a Quote</Link></li>
          </ul>
        </div>

        {/* Singapore Office */}
        <div className="lg:col-span-3">
          <h4 className="font-[family-name:var(--font-head)] text-[12px] font-bold uppercase tracking-[0.12em] text-white mb-4">
            Singapore Office
          </h4>
          <ul className="space-y-3.5 text-[14px] list-none p-0 m-0">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} aria-hidden="true" className="mt-1 shrink-0 text-[#7bc7ff]" />
              <span>
                {COMPANY.addressLines[0]}
                <br />
                {COMPANY.addressLines[1]}
                <br />
                {COMPANY.city} {COMPANY.postalCode}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} aria-hidden="true" className="shrink-0 text-[#7bc7ff]" />
              <a href={COMPANY.phoneHref} className="hover:text-white transition-colors">
                {COMPANY.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Building2 size={16} aria-hidden="true" className="shrink-0 text-[#7bc7ff]" />
              <span className="tabular">UEN {COMPANY.uen}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#09192b]">
        <div className="container-corporate py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#9bb0c4]">
          <p>© {year} {COMPANY.legalName} All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="rounded-[3px] border border-white/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#b8cde2]">
              Demo 6 · Hybrid Concept
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
