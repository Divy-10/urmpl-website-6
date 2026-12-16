import { Fragment, useMemo, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight, Search } from 'lucide-react';
import {
  PRODUCTS,
  VERTICALS,
  getIndustry,
  getProduct,
  getVertical,
  productsInVertical,
  searchProducts,
  type Product,
} from '@/data/catalog';
import { ENQUIRY_CHECKLIST } from '@/data/content';
import { usePageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
import { NotFound } from './NotFound';

function CatalogueCard({ product }: { product: Product }) {
  const vertical = getVertical(product.category);

  return (
    <article className="group flex flex-col">
      <Link
        to={`/products/${product.category}/${product.slug}`}
        className="overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]"
      >
        <img
          src={product.image.src}
          alt={product.image.alt}
          loading="eager"
          className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.09em] text-[#626e7d]">
          {vertical?.shortName}
          {product.code ? ` · ${product.code}` : ''}
        </p>
        <h3 className="mt-1 text-[17.5px] font-semibold text-[#0d2238] group-hover:text-[#175cd3] transition-colors">
          <Link to={`/products/${product.category}/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-1.5 flex-1 text-[14px] leading-[1.6] text-[#5b6674]">
          {product.shortDescription}
        </p>
        <div className="mt-3">
          <Link
            to={`/products/${product.category}/${product.slug}`}
            className="link-arrow text-[13.5px]"
          >
            View Specifications <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProductsIndex() {
  usePageMeta(
    'Products',
    'Browse URMPL raw material products across textile yarns, petrochemicals, polymers, chemicals, minerals, agro, and packaging.',
  );

  const [params, setParams] = useSearchParams();
  const initialQuery = params.get('q') ?? '';
  const initialCat = params.get('vertical') ?? 'all';
  const [query, setQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState(initialCat);

  const activeVerticals = VERTICALS.filter((v) => v.availability === 'active');
  const enquiryVerticals = VERTICALS.filter((v) => v.availability === 'enquiry');

  const filteredProducts = useMemo(() => {
    const base = query.trim() ? searchProducts(query) : PRODUCTS;
    if (categoryFilter === 'all') return base;
    return base.filter(
      (p) =>
        p.category === categoryFilter ||
        p.crossListed?.includes(categoryFilter as 'textile-yarns' | 'petrochemicals'),
    );
  }, [query, categoryFilter]);

  const updateFilter = (cat: string) => {
    setCategoryFilter(cat);
    const next = new URLSearchParams(params);
    if (cat === 'all') next.delete('vertical');
    else next.set('vertical', cat);
    setParams(next, { replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Product Catalogue"
        title="Industrial Raw Materials"
        intro="Search our 16 published commodities across textile yarns and petrochemicals, or enquire for additional industrial verticals. Specifications and packing are confirmed per enquiry."
        crumbs={[{ label: 'Products' }]}
      />

      {/* Catalogue Filter & Grid */}
      <section className="section-pad bg-white border-b border-[#e6eaef]" id="catalogue">
        <div className="container-corporate">
          <div className="mb-8 flex flex-col gap-4 border-b border-[#e6eaef] pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-[440px]">
              <Search
                size={17}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#626e7d]"
              />
              <label htmlFor="product-catalogue-search" className="sr-only">
                Search products by name, trade code, or alias
              </label>
              <input
                id="product-catalogue-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, code, or alias (e.g. PTA, DTY, viscose)"
                className="h-11 w-full rounded-[4px] border border-[#cfd7e2] bg-white pl-10 pr-4 text-[14.5px] text-[#18202c] focus:border-[#175cd3] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by vertical">
              <button
                type="button"
                role="tab"
                aria-selected={categoryFilter === 'all'}
                onClick={() => updateFilter('all')}
                className={`min-h-[40px] rounded-[4px] border px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                  categoryFilter === 'all'
                    ? 'border-[#175cd3] bg-[#175cd3] text-white'
                    : 'border-[#cfd7e2] bg-white text-[#434e5c] hover:border-[#0d2238]'
                }`}
              >
                All Products ({PRODUCTS.length})
              </button>
              {activeVerticals.map((v) => {
                const count = productsInVertical(v.slug).length;
                const active = categoryFilter === v.slug;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => updateFilter(v.slug)}
                    className={`min-h-[40px] rounded-[4px] border px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#175cd3] bg-[#175cd3] text-white'
                        : 'border-[#cfd7e2] bg-white text-[#434e5c] hover:border-[#0d2238]'
                    }`}
                  >
                    {v.shortName} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mb-7 text-[13.5px] font-medium text-[#626e7d]" aria-live="polite">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'commodity' : 'commodities'}
            {query.trim() ? ` matching “${query.trim()}”` : ''}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((prod) => (
                <CatalogueCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            <div className="rounded-[4px] border border-[#e6eaef] bg-[#f8fafc] p-8 text-center">
              <p className="text-[16px] font-semibold text-[#0d2238]">
                No published commodity matches “{query}”.
              </p>
              <p className="mt-1.5 text-[14px] text-[#5b6674]">
                Our Singapore desk evaluates custom grades across all six verticals directly on enquiry.
              </p>
              <div className="mt-5">
                <Link
                  to={`/request-quote?product=${encodeURIComponent(query)}`}
                  className="btn btn--primary"
                >
                  Enquire About “{query}” <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Enquiry-Based Verticals Directory */}
      <section className="section-pad bg-[#f8fafc]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Additional Verticals"
            title="Sourcing Available on Direct Enquiry"
            intro="Beyond our published textile and petrochemical grades, URMPL arranges industrial shipments across four supporting verticals."
          />

          <div className="divide-y divide-[#e6eaef] border-y border-[#e6eaef] bg-white px-6 rounded-[4px] border-x">
            {enquiryVerticals.map((v) => (
              <div
                key={v.id}
                className="py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="max-w-[660px]">
                  <h3 className="text-[17px] font-semibold text-[#0d2238]">
                    <Link to={`/products/${v.slug}`} className="hover:text-[#175cd3] transition-colors">
                      {v.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[14px] text-[#5b6674]">{v.summary}</p>
                </div>
                <Link
                  to={`/products/${v.slug}`}
                  className="link-arrow text-[13.5px] shrink-0"
                >
                  Explore Vertical <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a specification not listed above?"
        text="Share your required grade, order quantity, and destination port with our Singapore desk."
      />
    </>
  );
}

export function ProductCategory() {
  const { category = '' } = useParams();
  if (category === 'textile') {
    return <Navigate to="/products/textile-yarns" replace />;
  }

  const vertical = getVertical(category);
  usePageMeta(vertical ? vertical.name : 'Category Not Found', vertical?.intro);

  if (!vertical) return <NotFound />;

  const list = productsInVertical(vertical.slug);
  const others = VERTICALS.filter((v) => v.slug !== vertical.slug);

  return (
    <>
      <PageHero
        eyebrow={`Vertical 0${vertical.order}`}
        title={vertical.name}
        intro={vertical.intro}
        crumbs={[
          { label: 'Products', to: '/products' },
          { label: vertical.name },
        ]}
      >
        <Link
          to={`/request-quote?vertical=${encodeURIComponent(vertical.slug)}`}
          className="btn btn--primary"
        >
          Request a Quote <ArrowRight size={15} />
        </Link>
      </PageHero>

      <section className="section-pad bg-white border-b border-[#e6eaef]">
        <div className="container-corporate">
          {vertical.availability === 'active' && list.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="Published Portfolio"
                title={`${list.length} Commodities in ${vertical.shortName}`}
                intro="Select any grade to inspect technical scope, downstream applications, and quote pre-selection."
              />
              <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                {list.map((prod) => (
                  <CatalogueCard key={prod.id} product={prod} />
                ))}
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 overflow-hidden rounded-[4px] border border-[#e6eaef] bg-[#f8fafc]">
                <img
                  src={vertical.image.src}
                  alt={vertical.image.alt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 space-y-4">
                <p className="eyebrow">Direct Enquiry Portfolio</p>
                <h2>Sourcing {vertical.name} From Singapore</h2>
                <p className="text-[15.5px] leading-[1.72] text-[#434e5c]">
                  {vertical.summary} Our Singapore desk coordinates producer sourcing,
                  documentation, and shipment scheduling for {vertical.name.toLowerCase()} requirements
                  directly on enquiry.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    to={`/request-quote?vertical=${encodeURIComponent(vertical.slug)}`}
                    className="btn btn--primary"
                  >
                    Submit Grade Enquiry <ArrowRight size={15} />
                  </Link>
                  <Link to="/contact" className="btn btn--outline">
                    Contact Singapore Desk
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section-pad--tight bg-[#f8fafc]">
        <div className="container-corporate">
          <p className="eyebrow">Other Business Verticals</p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link
                key={o.id}
                to={`/products/${o.slug}`}
                className="flex items-center justify-between gap-2 rounded-[4px] border border-[#e6eaef] bg-white px-4 py-3 text-[13.5px] font-semibold text-[#0d2238] hover:border-[#175cd3] hover:text-[#175cd3] transition-colors"
              >
                <span className="truncate">{o.name}</span>
                <ArrowRight size={14} className="shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

export function ProductDetail() {
  const { category = '', slug = '' } = useParams();
  if (category === 'textile') {
    return <Navigate to={`/products/textile-yarns/${slug}`} replace />;
  }

  const product = getProduct(category, slug);
  const vertical = getVertical(category);

  usePageMeta(
    product ? `${product.name}${product.code ? ` (${product.code})` : ''}` : 'Product Not Found',
    product?.shortDescription,
  );

  if (!product || !vertical) return <NotFound />;

  const quoteHref = `/request-quote?product=${encodeURIComponent(
    `${product.category}/${product.slug}`,
  )}`;
  const related = productsInVertical(vertical.slug)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);
  const matchedIndustries = product.industries
    .map((s) => getIndustry(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <section className="bg-[#f8fafc] border-b border-[#e6eaef] py-10 md:py-14">
        <div className="container-corporate">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#626e7d] list-none p-0 m-0">
              <li><Link to="/" className="hover:text-[#175cd3]">Home</Link></li>
              {[
                { label: 'Products', to: '/products' },
                { label: vertical.name, to: `/products/${vertical.slug}` },
                { label: product.name },
              ].map((c, idx) => (
                <Fragment key={c.label}>
                  <ChevronRight size={13} aria-hidden="true" className="opacity-60" />
                  <li>
                    {c.to && idx < 2 ? (
                      <Link to={c.to} className="hover:text-[#175cd3]">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-semibold text-[#0d2238]">
                        {c.label}
                      </span>
                    )}
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow mb-0">
                {vertical.name}
                {product.code ? ` · ${product.code}` : ''}
              </p>
              <h1>{product.name}</h1>
              <p className="text-[16.5px] leading-[1.68] text-[#434e5c]">
                {product.shortDescription}
              </p>
              <p className="text-[15px] leading-[1.72] text-[#5b6674]">{product.overview}</p>
              {product.aliases.length > 0 && (
                <p className="text-[13.5px] text-[#626e7d]">
                  <strong className="font-semibold text-[#0d2238]">Aliases:</strong>{' '}
                  {product.aliases.join(' · ')}
                </p>
              )}

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link to={quoteHref} className="btn btn--primary">
                  Request a Quote for {product.code ?? product.name} <ArrowRight size={15} />
                </Link>
                <Link to="/contact" className="link-arrow justify-center sm:justify-start">
                  Ask Our Trading Desk <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[4px] border border-[#e6eaef] bg-white">
                <img
                  src={product.image.src}
                  alt={product.image.alt}
                  className="aspect-[16/11] w-full object-cover"
                />
                <p className="border-t border-[#e6eaef] px-4 py-2.5 text-[12px] text-[#626e7d]">
                  Illustrative commodity visual — certificates &amp; specs confirmed per enquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Table + RFQ Checklist */}
      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">Product Summary</p>
            <h2 className="text-[23px] mb-5">Commercial Overview</h2>
            <dl className="divide-y divide-[#e6eaef] border-y border-[#e6eaef]">
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#626e7d] shrink-0">
                  Primary Vertical
                </dt>
                <dd className="text-[14.5px] font-semibold text-[#175cd3] sm:text-right">
                  <Link to={`/products/${vertical.slug}`} className="hover:underline">
                    {vertical.name}
                  </Link>
                </dd>
              </div>
              {product.code && (
                <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#626e7d] shrink-0">
                    Trade Code
                  </dt>
                  <dd className="text-[14.5px] font-semibold text-[#0d2238] sm:text-right">
                    {product.code}
                  </dd>
                </div>
              )}
              {product.crossListed && product.crossListed.length > 0 && (
                <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#626e7d] shrink-0">
                    Cross-Listed Vertical
                  </dt>
                  <dd className="text-[14.5px] text-[#18202c] sm:text-right">
                    {product.crossListed.map((c) => getVertical(c)?.name ?? c).join(', ')}
                  </dd>
                </div>
              )}
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#626e7d] shrink-0">
                  Downstream Industries
                </dt>
                <dd className="text-[14.5px] text-[#175cd3] sm:text-right">
                  {matchedIndustries.map((ind, idx) => (
                    <span key={ind.id}>
                      {idx > 0 && ', '}
                      <Link to={`/industries/${ind.slug}`} className="hover:underline">
                        {ind.name}
                      </Link>
                    </span>
                  ))}
                </dd>
              </div>
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#626e7d] shrink-0">
                  Technical Specs &amp; COA
                </dt>
                <dd className="text-[14.5px] text-[#18202c] sm:text-right">
                  Confirmed per enquiry &amp; origin
                </dd>
              </div>
              <div className="py-3.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#626e7d] shrink-0">
                  Coordinated From
                </dt>
                <dd className="text-[14.5px] text-[#18202c] sm:text-right">Singapore Desk</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 rounded-[4px] border border-[#e6eaef] bg-[#f8fafc] p-6 md:p-7">
            <p className="eyebrow">RFQ Guidance</p>
            <h2 className="text-[22px]">What to Include in Your Enquiry</h2>
            <p className="mt-2 text-[14.5px] text-[#5b6674]">
              Including the details below lets our Singapore desk confirm origin options cleanly:
            </p>
            <ul className="mt-4 space-y-2.5 list-none p-0 m-0">
              {ENQUIRY_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#434e5c]">
                  <Check size={16} className="mt-0.5 shrink-0 text-[#175cd3]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad--tight border-t border-[#e6eaef] bg-[#f8fafc]">
          <div className="container-corporate">
            <SectionHeading
              eyebrow="Related Commodities"
              title={`More From ${vertical.shortName}`}
              aside={
                <Link to={`/products/${vertical.slug}`} className="link-arrow">
                  View All {vertical.shortName} <ArrowRight size={14} />
                </Link>
              }
            />
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {related.map((r) => (
                <CatalogueCard key={r.id} product={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
