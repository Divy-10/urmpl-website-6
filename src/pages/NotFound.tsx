import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '@/lib/seo';

export function NotFound() {
  usePageMeta('Page Not Found');

  return (
    <section className="section-pad bg-white">
      <div className="container-corporate max-w-[620px] text-center space-y-4">
        <p className="font-[family-name:var(--font-head)] text-[56px] font-bold leading-none text-[#e6eaef] tabular">
          404
        </p>
        <p className="eyebrow justify-center">Page Not Found</p>
        <h1>The requested page could not be located.</h1>
        <p className="text-[15.5px] text-[#5b6674]">
          The page you are looking for may have moved or is not part of this catalogue.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn--primary">
            Back to Home <ArrowRight size={15} />
          </Link>
          <Link to="/products" className="btn btn--outline">
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
