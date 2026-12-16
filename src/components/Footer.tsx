import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { COMPANY } from '@/data/company';
import { VERTICALS } from '@/data/catalog';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0d2238] text-[#b4c4d4]">
      <div className="container-corporate py-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand column */}
        <div className="lg:col-span-4">
          <BrandLogo variant="light" />
          <p className="mt-4 max-w-[330px] text-[13.5px] leading-[1.7] text-[#9fb2c5]">
            United Raw Material Pte. Ltd. is a Singapore-based international trading and indenting
            company established in 2006, connecting global producers with industrial buyers.
          </p>
          <a
            href={COMPANY.linkedInHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>LinkedIn</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>

        {/* Company */}
        <div className="lg:col-span-2">
          <h4 className="font-[family-name:var(--font-head)] text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white/90 mb-3.5">
            Company
          </h4>
          <ul className="space-y-2 text-[13.5px] list-none p-0 m-0">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/how-we-work" className="hover:text-white transition-colors">How We Work</Link></li>
            <li><Link to="/industries" className="hover:text-white transition-colors">Industries</Link></li>
            <li><Link to="/global-network" className="hover:text-white transition-colors">Global Network</Link></li>
            <li><Link to="/insights" className="hover:text-white transition-colors">Insights</Link></li>
            <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
          </ul>
        </div>

        {/* Product Verticals */}
        <div className="lg:col-span-3">
          <h4 className="font-[family-name:var(--font-head)] text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white/90 mb-3.5">
            Products
          </h4>
          <ul className="space-y-2 text-[13.5px] list-none p-0 m-0">
            <li><Link to="/products" className="hover:text-white transition-colors">All Products &amp; Search</Link></li>
            {VERTICALS.map((v) => (
              <li key={v.id}>
                <Link to={`/products/${v.slug}`} className="hover:text-white transition-colors">
                  {v.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Singapore Office & Enquiry */}
        <div className="lg:col-span-3">
          <h4 className="font-[family-name:var(--font-head)] text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white/90 mb-3.5">
            Singapore Office
          </h4>
          <div className="space-y-2.5 text-[13.5px]">
            <p className="leading-[1.6]">
              {COMPANY.addressLines[0]}
              <br />
              {COMPANY.addressLines[1]}
              <br />
              {COMPANY.city} {COMPANY.postalCode}
            </p>
            <p>
              <a href={COMPANY.phoneHref} className="text-white/90 hover:text-white transition-colors">
                {COMPANY.phone}
              </a>
            </p>
            <p className="tabular text-[#9fb2c5]">UEN {COMPANY.uen}</p>
            <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1">
              <Link to="/contact" className="text-[#9fd3fa] hover:text-white transition-colors font-medium">
                Contact
              </Link>
              <Link to="/request-quote" className="text-[#9fd3fa] hover:text-white transition-colors font-medium">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#09192b]">
        <div className="container-corporate py-5 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between text-[12.5px] text-[#8fa4b9]">
          <p>© {year} {COMPANY.legalName} All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
