import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/companies.js';
import { AGRICULTURAL_PRODUCTS } from '../data/catalog.js';
import { ZilovaLogoMark } from './Icons.jsx';

export default function Footer() {
  const { zilova, orenol } = COMPANY_CONFIG;

  return (
    <footer className="bg-[#072614] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Primary Agricultural Brand: Zilova Nigeria Limited */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 bg-white text-[#0B3B1E] rounded-xl px-3.5 py-2 shadow-sm"
            >
              <ZilovaLogoMark className="w-9 h-7" />
              <span className="font-display font-bold text-base tracking-tight text-[#0B3B1E]">
                {zilova.name}
              </span>
            </Link>

            <p className="text-sm text-emerald-100/80 leading-relaxed max-w-sm">
              {zilova.summary}
            </p>

            <div className="text-xs font-mono-tabular text-emerald-100/75">
              Registration: {zilova.registrationNumber}
            </div>

            <div className="pt-1">
              <div className="text-xs text-emerald-100/65 mb-2.5">Connect With Us</div>
              <div className="flex items-center gap-2.5">
                <a
                  href={zilova.social.linkedin}
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-emerald-100 hover:bg-[#D9231E] hover:border-[#D9231E] hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={zilova.social.instagram}
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-emerald-100 hover:bg-[#D9231E] hover:border-[#D9231E] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={zilova.social.x}
                  aria-label="X"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-emerald-100 hover:bg-[#D9231E] hover:border-[#D9231E] hover:text-white transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  aria-label="Global Enquiries"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-emerald-100 hover:bg-[#D9231E] hover:border-[#D9231E] hover:text-white transition-colors"
                >
                  <Globe className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Zilova Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Zilova Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Agricultural Products
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="hover:text-white transition-colors">
                  Our Impact
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Zilova
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Zilova
                </Link>
              </li>
            </ul>
          </div>

          {/* Agricultural Products */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white mb-4">
              Export Commodities
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              {AGRICULTURAL_PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Separate Entity Card: Orenol Investment Limited */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-6 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-emerald-100/80">
                  Separate Legal Entity
                </span>
                <span className="font-mono-tabular text-xs text-emerald-100">
                  {orenol.registrationNumber}
                </span>
              </div>
              <h3 className="font-display font-bold text-base text-white">
                {orenol.name}
              </h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Diversified Nigerian investment &amp; trading company operating across international trade, agricultural produce, solid minerals, sports management, entertainment, insurance, engineering, marketing, and private investigation.
              </p>

              <div className="space-y-2 pt-1 text-xs text-emerald-100/85">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{orenol.contact.address}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={`mailto:${orenol.contact.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {orenol.contact.email}
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={`tel:${orenol.contact.phone}`}
                    className="hover:text-white transition-colors font-mono-tabular"
                  >
                    {orenol.contact.phone}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/orenol"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#EAF3EE] transition-colors"
                >
                  <span>Visit Orenol Investment Page</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Tagline Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-emerald-100/75">
          <div className="font-display font-medium text-sm text-white text-center md:text-left">
            Building Bridges. Breaking Barriers. Delivering Excellence.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <span>© 2026. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
