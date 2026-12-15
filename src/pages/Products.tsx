import { Fragment, useMemo, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Search } from 'lucide-react';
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
import { Reveal } from '@/components/Motion';
import { NotFound } from './NotFound';

function ProductCard({ product }: { product: Product }) {
  const vertical = getVertical(product.category);
  const quoteHref = `/request-quote?product=${encodeURIComponent(
    `${product.category}/${product.slug}`,
  )}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#e5e9ee] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#c4d7ec] hover:shadow-[var(--shadow)]">
      <Link
        to={`/products/${product.category}/${product.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1f4f8]"
      >
        <img
          src={product.image.src}
          alt={product.image.alt}
          loading="eager"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.code && (
          <span className="absolute top-3 left-3 rounded-[4px] bg-[#102b46]/90 px-2.5 py-1 font-[family-name:var(--font-head)] text-[11.5px] font-extrabold tracking-[0.06em] text-white">
            {product.code}
          </span>
        )}
        {vertical && (
          <span className="absolute bottom-3 left-3 rounded-[4px] bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold text-[#102b46]">
            {vertical.shortName}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[18px] font-bold text-[#171b22] group-hover:text-[#1765d1] transition-colors">
          <Link to={`/products/${product.category}/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-[#5c6672]">
          {product.shortDescription}
        </p>
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#eef2f6] pt-4">
          <Link
            to={`/products/${product.category}/${product.slug}`}
            className="link-arrow text-[13.5px]"
          >
            Specifications <ArrowRight size={14} />
          </Link>
          <Link
            to={quoteHref}
            className="inline-flex min-h-[36px] items-center rounded-[4px] border border-[#d6dfe8] px-3 py-1.5 text-[12.5px] font-semibold text-[#102b46] hover:border-[#1765d1] hover:bg-[#e8f0fb] hover:text-[#1765d1] transition-colors"
          >
            Request Quote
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
        title="Industrial Raw Materials, Traded From Singapore"
        intro="Search our 16 published commodities across textile yarns and petrochemicals, or browse all six trading verticals. Grade, packing, and producer origin are confirmed per enquiry."
        image={{
          src: '/images/polymer-pellets-1800.webp',
          alt: 'Virgin polymer granules and industrial raw material feedstocks',
        }}
        crumbs={[{ label: 'Products' }]}
      />

      {/* Search + Filter Catalogue */}
      <section className="section-pad bg-white" id="catalogue">
        <div className="container-corporate">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-[460px]">
              <Search
                size={18}
                aria-hidden="true"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5c6672]"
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
                className="h-11 w-full rounded-[4px] border border-[#cdd6e0] bg-white pl-10 pr-4 text-[14.5px] text-[#171b22] focus:border-[#1765d1] focus:outline-none"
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
                    ? 'border-[#1765d1] bg-[#1765d1] text-white'
                    : 'border-[#d6dfe8] bg-white text-[#39424e] hover:border-[#1765d1]'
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
                        ? 'border-[#1765d1] bg-[#1765d1] text-white'
                        : 'border-[#d6dfe8] bg-white text-[#39424e] hover:border-[#1765d1]'
                    }`}
                  >
                    {v.shortName} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mb-6 text-[13.5px] font-medium text-[#5c6672]" aria-live="polite">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'commodity' : 'commodities'}
            {query.trim() ? ` matching “${query.trim()}”` : ''}
          </p>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            <div className="rounded-[6px] border border-[#e5e9ee] bg-[#f6f9fc] p-8 text-center">
              <p className="text-[16px] font-semibold text-[#171b22]">
                No published commodity matches “{query}”.
              </p>
              <p className="mt-1.5 text-[14px] text-[#5c6672]">
                If your requirement sits within our six trading verticals, our Singapore desk can
                review sourcing availability directly.
              </p>
              <div className="mt-5">
                <Link
                  to={`/request-quote?product=${encodeURIComponent(query)}`}
                  className="btn btn--primary"
                >
                  Enquire About “{query}” <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Six Business Verticals */}
      <section className="section-pad bg-[#eef4f8] border-t border-[#e5e9ee]">
        <div className="container-corporate">
          <SectionHeading
            eyebrow="Six Business Verticals"
            title="Browse by Product Category"
            intro="Select any vertical to inspect its product scope or submit an enquiry for specific grades."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VERTICALS.map((v, idx) => (
              <Reveal key={v.id} delay={(idx % 3) * 70}>
                <Link
                  to={`/products/${v.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#dce4ed] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1765d1]/50 hover:shadow-[var(--shadow)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#102b46]">
                    <img
                      src={v.image.src}
                      alt={v.image.alt}
                      loading="eager"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className={`absolute bottom-3 left-3 rounded-[4px] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] ${
                        v.availability === 'active'
                          ? 'bg-[#1765d1] text-white'
                          : 'bg-white/95 text-[#102b46]'
                      }`}
                    >
                      {v.availability === 'active'
                        ? `${productsInVertical(v.slug).length} Published Products`
                        : 'On Enquiry'}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[18.5px] font-bold text-[#171b22] group-hover:text-[#1765d1] transition-colors">
                      {v.name}
                    </h3>
                    <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-[#5c6672]">
                      {v.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1765d1]">
                      Explore Vertical <ArrowUpRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a grade not listed in our published matrix?"
        text="Share your exact specification, volume, and destination port. Our trading desk evaluates custom sourcing enquiries daily."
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
        eyebrow={`Vertical 0${vertical.order} · ${
          vertical.availability === 'active' ? 'Published Range' : 'Sourcing on Enquiry'
        }`}
        title={vertical.name}
        intro={vertical.intro}
        image={vertical.image}
        crumbs={[
          { label: 'Products', to: '/products' },
          { label: vertical.name },
        ]}
      >
        <Link
          to={`/request-quote?vertical=${encodeURIComponent(vertical.slug)}`}
          className="btn btn--primary"
        >
          Request a Quote for {vertical.shortName} <ArrowRight size={16} />
        </Link>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-corporate">
          {vertical.availability === 'active' && list.length > 0 ? (
            <>
              <SectionHeading
                eyebrow="Published Portfolio"
                title={`${list.length} Products in ${vertical.name}`}
                intro="Select any grade below to inspect technical scope, downstream industries, and direct RFQ pre-selection."
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {list.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-[6px] border border-[#dce4ed] bg-[#f6f9fc] p-8 md:p-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[640px]">
                <p className="eyebrow">Range in Preparation · Enquiry Welcome</p>
                <h2>Direct Sourcing for {vertical.name}</h2>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-[#39424e]">
                  We are finalising the published product list for this vertical. In the meantime,
                  our Singapore desk handles {vertical.name.toLowerCase()} requirements directly on an
                  enquiry basis — share your grade, quantity, packing, and destination port.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to={`/request-quote?vertical=${encodeURIComponent(vertical.slug)}`}
                  className="btn btn--primary"
                >
                  Request a Quote <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn btn--outline">
                  Contact Singapore Desk
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Other Verticals */}
      <section className="section-pad--tight bg-[#eef4f8] border-t border-[#e5e9ee]">
        <div className="container-corporate">
          <p className="eyebrow">Other Business Verticals</p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link
                key={o.id}
                to={`/products/${o.slug}`}
                className="flex items-center justify-between gap-2 rounded-[4px] border border-[#dce4ed] bg-white px-4 py-3.5 text-[14px] font-semibold text-[#171b22] hover:border-[#1765d1] hover:text-[#1765d1] transition-colors"
              >
                <span className="truncate">{o.name}</span>
                <ArrowRight size={15} className="shrink-0" />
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
      <section className="bg-[#f6f9fc] border-b border-[#e5e9ee] py-12 md:py-16">
        <div className="container-corporate">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#5c6672] list-none p-0 m-0">
              <li><Link to="/" className="hover:text-[#1765d1]">Home</Link></li>
              {[
                { label: 'Products', to: '/products' },
                { label: vertical.name, to: `/products/${vertical.slug}` },
                { label: product.name },
              ].map((c, idx) => (
                <Fragment key={c.label}>
                  <ChevronRight size={14} aria-hidden="true" className="opacity-65" />
                  <li>
                    {c.to && idx < 2 ? (
                      <Link to={c.to} className="hover:text-[#1765d1]">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-semibold text-[#171b22]">
                        {c.label}
                      </span>
                    )}
                  </li>
                </Fragment>
              ))}
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="eyebrow mb-0">{vertical.name}</span>
                {product.code && (
                  <span className="rounded-[3px] bg-[#102b46] px-2.5 py-0.5 font-[family-name:var(--font-head)] text-[12px] font-extrabold tracking-[0.06em] text-white">
                    {product.code}
                  </span>
                )}
              </div>
              <h1>{product.name}</h1>
              <p className="text-[17px] leading-[1.68] text-[#39424e]">
                {product.shortDescription}
              </p>
              <p className="text-[15.5px] leading-[1.7] text-[#5c6672]">{product.overview}</p>
              {product.aliases.length > 0 && (
                <p className="text-[13.5px] text-[#5c6672]">
                  <strong className="text-[#171b22]">Common industry names:</strong>{' '}
                  {product.aliases.join(' · ')}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <Link to={quoteHref} className="btn btn--primary">
                  Request a Quote for {product.code ?? product.name} <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn btn--outline">
                  Ask Our Trading Desk
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[6px] border border-[#dce4ed] bg-white shadow-[var(--shadow)]">
                <div className="relative aspect-[16/11] bg-[#102b46]">
                  <img
                    src={product.image.src}
                    alt={product.image.alt}
                    className="h-full w-full object-cover"
                  />
                  {product.code && (
                    <span className="absolute top-3 left-3 rounded-[4px] bg-[#102b46]/90 px-3 py-1 font-[family-name:var(--font-head)] text-[12px] font-extrabold text-white">
                      {product.code}
                    </span>
                  )}
                </div>
                <p className="px-4 py-2.5 text-[12px] text-[#5c6672] border-t border-[#e5e9ee]">
                  Illustrative commodity visual — producer certificates &amp; specs confirmed per
                  enquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Specification & Enquiry Guidance */}
      <section className="section-pad bg-white">
        <div className="container-corporate grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-[6px] border border-[#e5e9ee] bg-[#fafcfe] p-6 md:p-7">
            <p className="eyebrow">Specifications on Request</p>
            <h2 className="text-[24px]">What to Include in Your RFQ</h2>
            <p className="mt-2.5 text-[14.5px] text-[#5c6672]">
              Grade tolerances, packing, and origin certificates are confirmed per contract.
              Including the details below speeds up pricing turnaround:
            </p>
            <ul className="mt-5 space-y-3 list-none p-0 m-0">
              {ENQUIRY_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#39424e]">
                  <Check size={17} className="mt-0.5 shrink-0 text-[#1765d1]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <dl className="divide-y divide-[#e5e9ee] border-y border-[#e5e9ee]">
              <div className="py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#5c6672] shrink-0">
                  Primary Vertical
                </dt>
                <dd className="text-[15px] font-semibold text-[#1765d1] sm:text-right">
                  <Link to={`/products/${vertical.slug}`} className="hover:underline">
                    {vertical.name}
                  </Link>
                </dd>
              </div>
              {product.code && (
                <div className="py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#5c6672] shrink-0">
                    Trade Code
                  </dt>
                  <dd className="text-[15px] font-semibold text-[#171b22] sm:text-right">{product.code}</dd>
                </div>
              )}
              {product.crossListed && product.crossListed.length > 0 && (
                <div className="py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#5c6672] shrink-0">
                    Cross-Listed Vertical
                  </dt>
                  <dd className="text-[15px] text-[#171b22] sm:text-right">
                    {product.crossListed.map((c) => getVertical(c)?.name ?? c).join(', ')}
                  </dd>
                </div>
              )}
              <div className="py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#5c6672] shrink-0">
                  Downstream Industries
                </dt>
                <dd className="text-[15px] text-[#1765d1] sm:text-right">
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
              <div className="py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#5c6672] shrink-0">
                  Technical Specs &amp; COA
                </dt>
                <dd className="text-[15px] text-[#171b22] sm:text-right">Confirmed per enquiry &amp; origin</dd>
              </div>
              <div className="py-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#5c6672] shrink-0">
                  Coordinated From
                </dt>
                <dd className="text-[15px] text-[#171b22] sm:text-right">Singapore Desk</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Related Commodities */}
      {related.length > 0 && (
        <section className="section-pad--tight bg-[#eef4f8] border-t border-[#e5e9ee]">
          <div className="container-corporate">
            <SectionHeading
              eyebrow="Related Commodities"
              title={`More From ${vertical.shortName}`}
              aside={
                <Link to={`/products/${vertical.slug}`} className="link-arrow">
                  View All {vertical.shortName} <ArrowRight size={15} />
                </Link>
              }
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((r) => (
                <ProductCard key={r.id} product={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        eyebrow="Request a Quote"
        title={`Sourcing ${product.code ?? product.name}?`}
        text="Click below to open the quotation form with this commodity already selected."
        primaryLabel={`Quote ${product.code ?? product.name}`}
        primaryTo={quoteHref}
      />
    </>
  );
}
