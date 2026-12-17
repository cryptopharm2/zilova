import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandEmblem, ZilovaLogoMark } from './Icons.jsx';

export default function Navbar({ hasHeroOverlay = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isOrenolRoute =
    location.pathname.startsWith('/orenol') ||
    location.pathname.startsWith('/companies/orenol') ||
    location.pathname.startsWith('/services');

  const isTransparent = hasHeroOverlay && !scrolled && !mobileOpen;

  const navLinkClass = ({ isActive }) =>
    `relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
      isTransparent
        ? isActive
          ? 'text-white after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-white after:rounded-full'
          : 'text-white/90 hover:text-white'
        : isOrenolRoute
        ? isActive
          ? 'text-[#0756B9] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#0756B9] after:rounded-full'
          : 'text-[#17212F]/80 hover:text-[#0756B9]'
        : isActive
        ? 'text-[#0B3B1E] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#D9231E] after:rounded-full'
        : 'text-[#17212F]/80 hover:text-[#0B3B1E]'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isTransparent
          ? 'bg-transparent py-4'
          : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark keeping exact reference logo colors */}
        <Link
          to={isOrenolRoute ? '/orenol' : '/'}
          className={`flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3B1E] rounded-xl transition-all ${
            isOrenolRoute
              ? isTransparent
                ? 'text-white px-1 py-0.5'
                : 'text-[#092D57] px-1 py-0.5'
              : isTransparent
              ? 'bg-white/95 text-[#0B3B1E] px-3 py-1.5 shadow-sm'
              : 'text-[#0B3B1E] px-1 py-0.5'
          }`}
          aria-label={isOrenolRoute ? 'Orenol Investment Limited' : 'Zilova Nigeria Limited'}
        >
          {isOrenolRoute ? (
            <BrandEmblem
              className="w-8 h-8 shrink-0"
              variant={isTransparent ? 'light' : 'dark'}
            />
          ) : (
            <ZilovaLogoMark className="w-9 h-7 shrink-0" />
          )}
          <span className="font-display font-bold tracking-tight text-base sm:text-lg whitespace-nowrap">
            {isOrenolRoute ? 'ORENOL' : 'ZILOVA'}
          </span>
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Main Navigation"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
          <NavLink to="/sustainability" className={navLinkClass}>
            Our Impact
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/orenol" className={navLinkClass}>
            Orenol Investment
          </NavLink>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={isOrenolRoute ? '/contact?company=orenol' : '/contact'}
            className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isOrenolRoute
                ? isTransparent
                  ? 'bg-white text-[#092D57] hover:bg-[#EAF5FF] shadow-sm focus-visible:ring-white'
                  : 'bg-[#0756B9] text-white hover:bg-[#092D57] shadow-sm focus-visible:ring-[#0756B9]'
                : isTransparent
                ? 'bg-white text-[#0B3B1E] hover:bg-[#EAF3EE] shadow-sm focus-visible:ring-white'
                : 'bg-[#D9231E] text-white hover:bg-[#0B3B1E] shadow-sm focus-visible:ring-[#D9231E]'
            }`}
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer ${
              isTransparent
                ? 'text-white hover:bg-white/15'
                : 'text-[#0B3B1E] hover:bg-slate-100'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg max-h-[82vh] overflow-y-auto">
          <nav
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
            aria-label="Mobile Navigation"
          >
            <Link
              to="/"
              className="px-4 py-3 rounded-xl text-base font-medium text-[#17212F] hover:bg-[#EAF3EE] min-h-[44px] flex items-center"
            >
              Home (Zilova Nigeria Limited)
            </Link>
            <Link
              to="/products"
              className="px-4 py-3 rounded-xl text-base font-medium text-[#17212F] hover:bg-[#EAF3EE] min-h-[44px] flex items-center"
            >
              Agricultural Products
            </Link>
            <Link
              to="/sustainability"
              className="px-4 py-3 rounded-xl text-base font-medium text-[#17212F] hover:bg-[#EAF3EE] min-h-[44px] flex items-center"
            >
              Our Impact
            </Link>
            <Link
              to="/about"
              className="px-4 py-3 rounded-xl text-base font-medium text-[#17212F] hover:bg-[#EAF3EE] min-h-[44px] flex items-center"
            >
              About Zilova
            </Link>
            <Link
              to="/orenol"
              className="px-4 py-3 rounded-xl text-base font-semibold text-[#0756B9] bg-[#EAF5FF]/60 hover:bg-[#EAF5FF] min-h-[44px] flex items-center justify-between"
            >
              <span>Orenol Investment Limited</span>
              <span className="font-mono-tabular text-xs text-slate-600">RC 8354241</span>
            </Link>

            <div className="pt-3 mt-2 border-t border-slate-100">
              <Link
                to={isOrenolRoute ? '/contact?company=orenol' : '/contact'}
                className={`w-full inline-flex items-center justify-center rounded-full text-white font-semibold py-3 px-6 text-base min-h-[44px] transition-colors ${
                  isOrenolRoute
                    ? 'bg-[#0756B9] hover:bg-[#092D57]'
                    : 'bg-[#D9231E] hover:bg-[#0B3B1E]'
                }`}
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
