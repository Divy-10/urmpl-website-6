import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { COMPANY, PRIMARY_NAV } from '@/data/company';
import { VERTICALS } from '@/data/catalog';
import { BrandLogo } from './BrandLogo';

type OpenMenuKey = null | 'about' | 'products' | 'global';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenuKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const navWrapRef = useRef<HTMLDivElement>(null);
  const drawerPanelRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedRef = useRef<{ key: OpenMenuKey; ts: number }>({ key: null, ts: 0 });

  const isHomeActive = pathname === '/';
  const isAboutActive =
    pathname.startsWith('/about') ||
    pathname.startsWith('/how-we-work') ||
    pathname.startsWith('/industries') ||
    pathname.startsWith('/careers');
  const isProductsActive = pathname.startsWith('/products');
  const isGlobalActive =
    pathname.startsWith('/global-network') || pathname.startsWith('/insights');

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const onDoc = (e: MouseEvent) => {
      if (navWrapRef.current && !navWrapRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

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

  const scheduleOpen = (key: OpenMenuKey) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu((cur) => {
      if (cur !== key) {
        hoverOpenedRef.current = { key, ts: Date.now() };
      }
      return key;
    });
  };

  const toggleMenu = (key: OpenMenuKey) => {
    setOpenMenu((cur) => {
      if (
        cur === key &&
        hoverOpenedRef.current.key === key &&
        Date.now() - hoverOpenedRef.current.ts < 500
      ) {
        return key;
      }
      return cur === key ? null : key;
    });
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 130);
  };

  const aboutGroup = PRIMARY_NAV.find((n) => n.to === '/about');
  const globalGroup = PRIMARY_NAV.find((n) => n.to === '/global-network');

  return (
    <>
      <header
        ref={navWrapRef}
        className={`sticky top-0 z-50 border-b bg-white/98 backdrop-blur-sm transition-colors duration-200 ${
          scrolled ? 'border-[#dfe5ed]' : 'border-[#e6eaef]'
        }`}
      >
        <div className="container-corporate flex h-[72px] items-center justify-between gap-6">
          <BrandLogo />

          {/* Streamlined Primary Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center">
            <ul className="flex items-center gap-1 list-none m-0 p-0">
              {/* 1. Home */}
              <li>
                <NavLink
                  to="/"
                  end
                  className={`inline-flex items-center px-3 py-2 text-[14px] whitespace-nowrap transition-colors ${
                    isHomeActive
                      ? 'font-semibold text-[#175cd3]'
                      : 'font-medium text-[#18202c] hover:text-[#175cd3]'
                  }`}
                >
                  Home
                </NavLink>
              </li>

              {/* 2. About Us (compact dropdown) */}
              <li
                className="relative"
                onMouseEnter={() => scheduleOpen('about')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'about'}
                  aria-haspopup="true"
                  onClick={() => toggleMenu('about')}
                  className={`inline-flex items-center gap-1 px-3 py-2 text-[14px] whitespace-nowrap transition-colors bg-transparent border-0 cursor-pointer ${
                    isAboutActive || openMenu === 'about'
                      ? 'font-semibold text-[#175cd3]'
                      : 'font-medium text-[#18202c] hover:text-[#175cd3]'
                  }`}
                >
                  <span>About Us</span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-150 ${
                      openMenu === 'about' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openMenu === 'about' && aboutGroup?.children && (
                    <motion.div
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="absolute left-0 top-full mt-1 w-[270px] rounded-[4px] border border-[#e6eaef] bg-white p-2 shadow-[var(--shadow)]"
                    >
                      {aboutGroup.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          onClick={() => setOpenMenu(null)}
                          className="block rounded-[4px] px-3 py-2.5 hover:bg-[#f8fafc] transition-colors group"
                        >
                          <span className="block text-[13.5px] font-semibold text-[#0d2238] group-hover:text-[#175cd3]">
                            {child.label}
                          </span>
                          {child.description && (
                            <span className="block mt-0.5 text-[12px] leading-snug text-[#626e7d]">
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {/* 3. Products (clean compact dropdown) */}
              <li
                className="relative"
                onMouseEnter={() => scheduleOpen('products')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'products'}
                  aria-haspopup="true"
                  onClick={() => toggleMenu('products')}
                  className={`inline-flex items-center gap-1 px-3 py-2 text-[14px] whitespace-nowrap transition-colors bg-transparent border-0 cursor-pointer ${
                    isProductsActive || openMenu === 'products'
                      ? 'font-semibold text-[#175cd3]'
                      : 'font-medium text-[#18202c] hover:text-[#175cd3]'
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-150 ${
                      openMenu === 'products' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openMenu === 'products' && (
                    <motion.div
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="absolute left-0 top-full mt-1 w-[300px] rounded-[4px] border border-[#e6eaef] bg-white p-2 shadow-[var(--shadow)]"
                    >
                      <Link
                        to="/products"
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center justify-between rounded-[4px] border-b border-[#eef2f6] px-3 py-2.5 mb-1 text-[13.5px] font-semibold text-[#175cd3] hover:bg-[#f8fafc]"
                      >
                        <span>All Products &amp; Search</span>
                        <ArrowRight size={14} />
                      </Link>
                      {VERTICALS.map((v) => (
                        <Link
                          key={v.id}
                          to={`/products/${v.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between rounded-[4px] px-3 py-2 text-[13.5px] text-[#18202c] hover:bg-[#f8fafc] hover:text-[#175cd3] transition-colors"
                        >
                          <span className="font-medium">{v.name}</span>
                          {v.availability === 'enquiry' && (
                            <span className="text-[11px] text-[#626e7d]">On enquiry</span>
                          )}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {/* 4. Global Presence (compact dropdown) */}
              <li
                className="relative"
                onMouseEnter={() => scheduleOpen('global')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === 'global'}
                  aria-haspopup="true"
                  onClick={() => toggleMenu('global')}
                  className={`inline-flex items-center gap-1 px-3 py-2 text-[14px] whitespace-nowrap transition-colors bg-transparent border-0 cursor-pointer ${
                    isGlobalActive || openMenu === 'global'
                      ? 'font-semibold text-[#175cd3]'
                      : 'font-medium text-[#18202c] hover:text-[#175cd3]'
                  }`}
                >
                  <span>Global Presence</span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className={`transition-transform duration-150 ${
                      openMenu === 'global' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openMenu === 'global' && globalGroup?.children && (
                    <motion.div
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="absolute right-0 top-full mt-1 w-[270px] rounded-[4px] border border-[#e6eaef] bg-white p-2 shadow-[var(--shadow)]"
                    >
                      {globalGroup.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          onClick={() => setOpenMenu(null)}
                          className="block rounded-[4px] px-3 py-2.5 hover:bg-[#f8fafc] transition-colors group"
                        >
                          <span className="block text-[13.5px] font-semibold text-[#0d2238] group-hover:text-[#175cd3]">
                            {child.label}
                          </span>
                          {child.description && (
                            <span className="block mt-0.5 text-[12px] leading-snug text-[#626e7d]">
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {/* 5. Contact */}
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `inline-flex items-center px-3 py-2 text-[14px] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'font-semibold text-[#175cd3]'
                        : 'font-medium text-[#18202c] hover:text-[#175cd3]'
                    }`
                  }
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link to="/request-quote" className="hidden sm:inline-flex btn btn--primary btn--sm">
              Request a Quote
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#e6eaef] bg-white text-[#0d2238] hover:border-[#175cd3] transition-colors cursor-pointer"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Clean Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[120] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#0d2238]/40"
            />
            <motion.aside
              ref={drawerPanelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={reduced ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={reduced ? { x: 0 } : { x: '100%' }}
              transition={{ duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 flex w-[min(360px,88vw)] flex-col bg-white border-l border-[#e6eaef] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-[#e6eaef] px-5 h-[72px]">
                <BrandLogo onClick={() => setDrawerOpen(false)} />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#e6eaef] text-[#0d2238] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1">
                <ul className="list-none m-0 p-0">
                  <li className="border-b border-[#e6eaef]">
                    <NavLink
                      to="/"
                      end
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `block px-5 py-3.5 text-[15px] font-semibold transition-colors ${
                          isActive
                            ? 'border-l-[3px] border-l-[#175cd3] bg-[#f8fafc] text-[#175cd3]'
                            : 'text-[#0d2238]'
                        }`
                      }
                    >
                      Home
                    </NavLink>
                  </li>

                  {/* About Us Accordion */}
                  <li className="border-b border-[#e6eaef]">
                    <button
                      type="button"
                      aria-expanded={mobileSection === 'about'}
                      onClick={() => setMobileSection((s) => (s === 'about' ? null : 'about'))}
                      className={`flex w-full items-center justify-between px-5 py-3.5 text-[15px] font-semibold bg-transparent border-0 cursor-pointer text-left ${
                        isAboutActive ? 'text-[#175cd3]' : 'text-[#0d2238]'
                      }`}
                    >
                      <span>About Us</span>
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-150 ${
                          mobileSection === 'about' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileSection === 'about' && aboutGroup?.children && (
                      <ul className="list-none m-0 bg-[#f8fafc] py-1.5 border-t border-[#e6eaef]">
                        {aboutGroup.children.map((c) => (
                          <li key={c.to}>
                            <Link
                              to={c.to}
                              onClick={() => setDrawerOpen(false)}
                              className="block px-8 py-2.5 text-[14px] text-[#434e5c] hover:text-[#175cd3]"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>

                  {/* Products Accordion */}
                  <li className="border-b border-[#e6eaef]">
                    <button
                      type="button"
                      aria-expanded={mobileSection === 'products'}
                      onClick={() => setMobileSection((s) => (s === 'products' ? null : 'products'))}
                      className={`flex w-full items-center justify-between px-5 py-3.5 text-[15px] font-semibold bg-transparent border-0 cursor-pointer text-left ${
                        isProductsActive ? 'text-[#175cd3]' : 'text-[#0d2238]'
                      }`}
                    >
                      <span>Products</span>
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-150 ${
                          mobileSection === 'products' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileSection === 'products' && (
                      <ul className="list-none m-0 bg-[#f8fafc] py-1.5 border-t border-[#e6eaef]">
                        <li>
                          <Link
                            to="/products"
                            onClick={() => setDrawerOpen(false)}
                            className="block px-8 py-2.5 text-[14px] font-semibold text-[#175cd3]"
                          >
                            All Products &amp; Search
                          </Link>
                        </li>
                        {VERTICALS.map((v) => (
                          <li key={v.id}>
                            <Link
                              to={`/products/${v.slug}`}
                              onClick={() => setDrawerOpen(false)}
                              className="block px-8 py-2.5 text-[14px] text-[#434e5c] hover:text-[#175cd3]"
                            >
                              {v.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>

                  {/* Global Presence Accordion */}
                  <li className="border-b border-[#e6eaef]">
                    <button
                      type="button"
                      aria-expanded={mobileSection === 'global'}
                      onClick={() => setMobileSection((s) => (s === 'global' ? null : 'global'))}
                      className={`flex w-full items-center justify-between px-5 py-3.5 text-[15px] font-semibold bg-transparent border-0 cursor-pointer text-left ${
                        isGlobalActive ? 'text-[#175cd3]' : 'text-[#0d2238]'
                      }`}
                    >
                      <span>Global Presence</span>
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-150 ${
                          mobileSection === 'global' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileSection === 'global' && globalGroup?.children && (
                      <ul className="list-none m-0 bg-[#f8fafc] py-1.5 border-t border-[#e6eaef]">
                        {globalGroup.children.map((c) => (
                          <li key={c.to}>
                            <Link
                              to={c.to}
                              onClick={() => setDrawerOpen(false)}
                              className="block px-8 py-2.5 text-[14px] text-[#434e5c] hover:text-[#175cd3]"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>

                  {/* Contact */}
                  <li className="border-b border-[#e6eaef]">
                    <NavLink
                      to="/contact"
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `block px-5 py-3.5 text-[15px] font-semibold transition-colors ${
                          isActive
                            ? 'border-l-[3px] border-l-[#175cd3] bg-[#f8fafc] text-[#175cd3]'
                            : 'text-[#0d2238]'
                        }`
                      }
                    >
                      Contact
                    </NavLink>
                  </li>
                </ul>
              </nav>

              <div className="border-t border-[#e6eaef] bg-[#f8fafc] p-5 flex flex-col gap-3">
                <Link
                  to="/request-quote"
                  onClick={() => setDrawerOpen(false)}
                  className="btn btn--primary w-full"
                >
                  Request a Quote <ArrowRight size={15} />
                </Link>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-2 text-[14px] font-semibold text-[#0d2238]"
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
