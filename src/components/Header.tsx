import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  PhoneCall,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { COMPANY, PRIMARY_NAV } from '@/data/company';
import { PRODUCTS, VERTICALS } from '@/data/catalog';
import { BrandLogo } from './BrandLogo';

function TopBar() {
  return (
    <div className="bg-[#0b131d] text-[12.5px] text-white/80">
      <div className="container-corporate flex min-h-[38px] items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white transition-colors"
          >
            <Phone size={13} aria-hidden="true" />
            <span>{COMPANY.phone}</span>
          </a>
          <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap">
            <MapPin size={13} aria-hidden="true" />
            <span>{COMPANY.addressShort}</span>
          </span>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden lg:inline-flex items-center whitespace-nowrap tabular text-white/70">
            UEN {COMPANY.uen}
          </span>
          <Link
            to="/request-quote?type=callback"
            className="inline-flex items-center gap-1.5 font-semibold text-white whitespace-nowrap lg:border-l lg:border-white/20 lg:pl-5 hover:text-[#9fd3fa] transition-colors"
          >
            <PhoneCall size={13} aria-hidden="true" />
            <span className="border-b border-white/40">Request a Callback</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const megaContainerRef = useRef<HTMLDivElement>(null);
  const drawerPanelRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const isProductsActive = pathname.startsWith('/products');

  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (megaContainerRef.current && !megaContainerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [megaOpen]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', drawerOpen);
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const id = window.setTimeout(() => {
      drawerPanelRef.current?.querySelector<HTMLElement>('button, a')?.focus();
    }, 30);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(id);
      document.body.classList.remove('no-scroll');
    };
  }, [drawerOpen]);

  const openMega = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!megaOpen) {
      hoverOpenedAtRef.current = Date.now();
      setMegaOpen(true);
    }
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      <TopBar />
      <header
        ref={megaContainerRef}
        className={`sticky top-0 z-50 border-b bg-white/98 backdrop-blur-sm transition-all duration-300 ${
          scrolled
            ? 'border-[#e5e9ee] shadow-[0_8px_24px_-16px_rgba(16,43,70,0.28)]'
            : 'border-[#e5e9ee]/70'
        }`}
      >
        <div
          className={`container-corporate flex items-center justify-between gap-4 transition-[height] duration-300 ${
            scrolled ? 'h-[66px]' : 'h-[76px]'
          }`}
        >
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            <ul className="flex items-center gap-0.5 list-none m-0 p-0">
              {PRIMARY_NAV.map((item) => {
                if (item.to === '/products') {
                  return (
                    <li
                      key={item.to}
                      onMouseEnter={openMega}
                      onMouseLeave={scheduleCloseMega}
                      className="relative"
                    >
                      <button
                        type="button"
                        aria-expanded={megaOpen}
                        aria-haspopup="true"
                        onClick={() => {
                          if (Date.now() - hoverOpenedAtRef.current < 450) {
                            return;
                          }
                          setMegaOpen((o) => !o);
                        }}
                        className={`group relative inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-2.5 text-[13.5px] xl:text-[14px] whitespace-nowrap transition-colors cursor-pointer bg-transparent border-0 ${
                          isProductsActive || megaOpen
                            ? 'font-semibold text-[#1765d1]'
                            : 'font-medium text-[#171b22] hover:text-[#1765d1]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={14}
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                        />
                        <span
                          aria-hidden="true"
                          className={`absolute left-2.5 right-2.5 xl:left-3.5 xl:right-3.5 bottom-0.5 h-[2px] bg-[#1765d1] transition-transform duration-200 origin-left ${
                            isProductsActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `group relative inline-flex items-center px-2.5 xl:px-3.5 py-2.5 text-[13.5px] xl:text-[14px] whitespace-nowrap transition-colors ${
                          isActive
                            ? 'font-semibold text-[#1765d1]'
                            : 'font-medium text-[#171b22] hover:text-[#1765d1]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          <span
                            aria-hidden="true"
                            className={`absolute left-2.5 right-2.5 xl:left-3.5 xl:right-3.5 bottom-0.5 h-[2px] bg-[#1765d1] transition-transform duration-200 origin-left ${
                              isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/request-quote"
              className="hidden sm:inline-flex btn btn--primary btn--sm"
            >
              Request a Quote <ArrowRight size={14} />
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#e5e9ee] bg-white text-[#171b22] hover:border-[#1765d1] hover:text-[#1765d1] transition-colors cursor-pointer"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Desktop Product Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
              className="hidden lg:block absolute left-0 right-0 top-full border-t-2 border-t-[#1765d1] border-b border-b-[#e5e9ee] bg-white shadow-[0_24px_48px_-16px_rgba(16,43,70,0.18)]"
            >
              <div className="container-corporate py-7 grid grid-cols-12 gap-8">
                {/* Left: 6 Business Verticals */}
                <div className="col-span-7 border-r border-[#e5e9ee] pr-8">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5c6672]">
                      Six Business Verticals
                    </p>
                    <Link
                      to="/products"
                      onClick={() => setMegaOpen(false)}
                      className="link-arrow text-[13px]"
                    >
                      All Products &amp; Search <ArrowRight size={14} />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {VERTICALS.map((v) => (
                      <Link
                        key={v.id}
                        to={`/products/${v.slug}`}
                        onClick={() => setMegaOpen(false)}
                        className="group flex items-start gap-3 rounded-[6px] border border-transparent p-2.5 hover:border-[#d7e2ee] hover:bg-[#f6f9fc] transition-colors"
                      >
                        <img
                          src={v.image.src}
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-[4px] object-cover"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-[family-name:var(--font-head)] text-[14px] font-bold text-[#171b22] group-hover:text-[#1765d1] truncate">
                              {v.name}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[12px] leading-[1.45] text-[#5c6672] line-clamp-2">
                            {v.summary}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Right: Featured Active Products */}
                <div className="col-span-5 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5c6672] mb-4">
                      Key Published Commodities
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {featuredProducts.map((p) => (
                        <Link
                          key={p.id}
                          to={`/products/${p.category}/${p.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="flex items-center gap-2.5 rounded-[4px] px-2.5 py-2 text-[13px] hover:bg-[#eef4f8] transition-colors group"
                        >
                          <span className="inline-flex h-6 min-w-[38px] items-center justify-center rounded-[3px] bg-[#e8f0fb] px-1.5 font-[family-name:var(--font-head)] text-[11px] font-extrabold text-[#1765d1]">
                            {p.code ?? p.shortDescription.slice(0, 3)}
                          </span>
                          <span className="truncate font-medium text-[#171b22] group-hover:text-[#1765d1]">
                            {p.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-[6px] bg-[#eef4f8] px-4 py-3">
                    <div>
                      <p className="text-[13px] font-semibold text-[#102b46]">
                        Need grade availability or CFR/CIF pricing?
                      </p>
                      <p className="text-[12px] text-[#5c6672]">
                        Coordinated directly from our Singapore desk.
                      </p>
                    </div>
                    <Link
                      to="/request-quote"
                      onClick={() => setMegaOpen(false)}
                      className="btn btn--primary btn--sm shrink-0"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Viewport Slide-Over Drawer (fixed z-[120], immune to parent clipping) */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[120] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#0b131d]/55 backdrop-blur-[2px]"
            />
            <motion.aside
              ref={drawerPanelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={reduced ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reduced ? { x: 0 } : { x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 flex w-[min(370px,88vw)] flex-col bg-white shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#e5e9ee] px-5 py-4">
                <BrandLogo onClick={() => setDrawerOpen(false)} />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#e5e9ee] text-[#171b22] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1">
                <ul className="list-none m-0 p-0">
                  <li className="border-b border-[#e5e9ee]">
                    <NavLink
                      to="/"
                      end
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `block px-5 py-3.5 font-[family-name:var(--font-head)] text-[15.5px] font-bold transition-colors ${
                          isActive
                            ? 'border-l-[3px] border-l-[#1765d1] bg-[#f4f8fd] text-[#1765d1]'
                            : 'text-[#171b22] hover:bg-[#f9fbfd]'
                        }`
                      }
                    >
                      Home
                    </NavLink>
                  </li>

                  {PRIMARY_NAV.map((item) =>
                    item.to === '/products' ? (
                      <li key={item.to} className="border-b border-[#e5e9ee]">
                        <button
                          type="button"
                          aria-expanded={mobileProductsOpen}
                          onClick={() => setMobileProductsOpen((s) => !s)}
                          className={`flex w-full items-center justify-between px-5 py-3.5 font-[family-name:var(--font-head)] text-[15.5px] font-bold bg-transparent border-0 cursor-pointer text-left ${
                            isProductsActive ? 'text-[#1765d1]' : 'text-[#171b22]'
                          }`}
                        >
                          <span>Products</span>
                          <ChevronDown
                            size={18}
                            className={`transition-transform duration-200 ${
                              mobileProductsOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {mobileProductsOpen && (
                          <ul className="list-none m-0 bg-[#f6f9fc] py-1.5 border-t border-[#e5e9ee]">
                            <li>
                              <Link
                                to="/products"
                                onClick={() => setDrawerOpen(false)}
                                className="block px-8 py-2.5 text-[14px] font-semibold text-[#1765d1]"
                              >
                                All Products &amp; Search
                              </Link>
                            </li>
                            {VERTICALS.map((v) => (
                              <li key={v.id}>
                                <Link
                                  to={`/products/${v.slug}`}
                                  onClick={() => setDrawerOpen(false)}
                                  className="block px-8 py-2.5 text-[14px] text-[#39424e] hover:text-[#1765d1]"
                                >
                                  {v.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ) : (
                      <li key={item.to} className="border-b border-[#e5e9ee]">
                        <NavLink
                          to={item.to}
                          onClick={() => setDrawerOpen(false)}
                          className={({ isActive }) =>
                            `block px-5 py-3.5 font-[family-name:var(--font-head)] text-[15.5px] font-bold transition-colors ${
                              isActive
                                ? 'border-l-[3px] border-l-[#1765d1] bg-[#f4f8fd] text-[#1765d1]'
                                : 'text-[#171b22] hover:bg-[#f9fbfd]'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                      </li>
                    ),
                  )}
                </ul>
              </nav>

              <div className="border-t border-[#e5e9ee] bg-[#f6f9fc] p-5 flex flex-col gap-3">
                <Link
                  to="/request-quote"
                  onClick={() => setDrawerOpen(false)}
                  className="btn btn--primary w-full"
                >
                  Request a Quote <ArrowRight size={16} />
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-2 text-[14px] font-semibold text-[#102b46]"
                >
                  <Phone size={15} aria-hidden="true" />
                  {COMPANY.phone}
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
