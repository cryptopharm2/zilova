import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, Sprout } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { COMPANY_CONFIG } from '../config/companies.js';
import { MEDIA_ASSETS } from '../data/catalog.js';

export default function CompaniesPage() {
  return (
    <div>
      <PageMeta
        title="Our Companies | Zilova Nigeria Limited & Orenol Investment Limited"
        description="Explore the distinct legal structures, capabilities, and mandates of Zilova Nigeria Limited and Orenol Investment Limited (RC 8354241)."
      />

      <PageBanner
        eyebrow="Our Companies"
        title="Two Independent Nigerian Companies. Distinct Mandates."
        description="Zilova Nigeria Limited and Orenol Investment Limited operate as separate legal entities—not parent and subsidiary—delivering specialized agricultural exports and diversified commercial solutions."
        breadcrumbs={[{ label: 'Our Companies' }]}
      />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* ZILOVA */}
            <Reveal className="flex">
              <div className="w-full rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-60 w-full">
                    <MediaFrame
                      src={MEDIA_ASSETS.heroFarmland}
                      alt="Zilova Nigeria Limited agricultural operations"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#31965B] mb-2">
                      <Sprout className="w-4 h-4" />
                      <span>Strictly Agricultural</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#092D57]">
                      {COMPANY_CONFIG.zilova.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {COMPANY_CONFIG.zilova.tagline}
                    </p>
                    <p className="mt-4 text-slate-600 leading-relaxed">
                      {COMPANY_CONFIG.zilova.summary}
                    </p>
                    <h3 className="font-display font-bold text-sm text-[#092D57] mt-6 mb-3">
                      Core Agricultural Activities
                    </h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {[
                        'Agricultural produce sourcing & farmer partnerships',
                        'Agricultural processing & export preparation',
                        'Cocoa beans, cocoa powder, cashew nuts, shea oil & shea butter exports',
                        'Almond seeds, ginger, sesame seeds, walnuts & charcoal',
                        'International agricultural supply and logistics',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#31965B] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-8 pb-8 pt-4 flex flex-wrap gap-3">
                  <Link
                    to="/companies/zilova"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0756B9] hover:bg-[#092D57] text-white font-semibold px-6 py-3 text-sm transition-colors"
                  >
                    <span>Explore Zilova Nigeria Limited</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact?company=zilova"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 text-[#092D57] hover:bg-slate-50 font-semibold px-6 py-3 text-sm transition-colors"
                  >
                    <span>Enquire with Zilova</span>
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* ORENOL */}
            <Reveal delay={80} className="flex">
              <div className="w-full rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-60 w-full">
                    <MediaFrame
                      src={MEDIA_ASSETS.exportCargoPort}
                      alt="Orenol Investment Limited global trading and investment operations"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0756B9] mb-2">
                      <Building2 className="w-4 h-4" />
                      <span className="font-mono-tabular">
                        {COMPANY_CONFIG.orenol.registrationNumber} · Diversified Investment &amp; Trading
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#092D57]">
                      {COMPANY_CONFIG.orenol.name}
                    </h2>
                    <p className="text-sm font-medium text-slate-500 mt-1">
                      {COMPANY_CONFIG.orenol.tagline}
                    </p>
                    <p className="mt-4 text-slate-600 leading-relaxed">
                      {COMPANY_CONFIG.orenol.summary}
                    </p>
                    <h3 className="font-display font-bold text-sm text-[#092D57] mt-6 mb-3">
                      Nine Diversified Business Areas
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                      {[
                        'Import and Export',
                        'Agricultural Produce',
                        'Solid Minerals',
                        'Sports Management',
                        'Entertainment',
                        'Insurance Brokerage',
                        'Engineering',
                        'Marketing',
                        'Private Investigation',
                      ].map((area) => (
                        <li key={area} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#0756B9] shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-8 pb-8 pt-4 flex flex-wrap gap-3">
                  <Link
                    to="/companies/orenol"
                    className="inline-flex items-center gap-2 rounded-full bg-[#092D57] hover:bg-[#0756B9] text-white font-semibold px-6 py-3 text-sm transition-colors"
                  >
                    <span>Explore Orenol Investment Limited</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact?company=orenol"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 text-[#092D57] hover:bg-slate-50 font-semibold px-6 py-3 text-sm transition-colors"
                  >
                    <span>Enquire with Orenol</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
