import { Link } from 'react-router-dom';
import { ArrowRight, Sprout } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { DynamicIcon } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { ORENOL_SERVICES, WORKFLOW_STEPS } from '../data/catalog.js';

export default function ServicesPage() {
  return (
    <div>
      <PageMeta
        title="Our Services | Orenol Investment Limited (RC 8354241)"
        description="Explore Orenol Investment Limited's diversified business services: Import & Export, Agricultural Produce, Solid Minerals, Sports Management, Entertainment, Insurance Brokerage, Engineering, Marketing, and Private Investigation."
      />

      <PageBanner
        theme="orenol"
        eyebrow="Orenol Investment Limited · RC 8354241"
        title="Beyond Agriculture. Beyond Boundaries."
        description="Discover the diversified services and investment divisions offered by Orenol Investment Limited alongside its agricultural produce export operations."
        breadcrumbs={[{ label: 'Our Services' }]}
      />

      {/* Orenol Services Grid */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12">
            <h2 className="font-display text-3xl font-bold text-[#092D57]">
              Diversified Commercial &amp; Professional Divisions
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Unlike Zilova Nigeria Limited—which operates exclusively in agriculture—Orenol Investment Limited serves clients across nine diversified commercial areas in Nigeria and international markets.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ORENOL_SERVICES.map((service) => (
              <Reveal key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex flex-col justify-between h-full rounded-3xl bg-[#F5F7FA] hover:bg-white border border-slate-200/90 hover:border-[#0756B9]/35 p-7 transition-all hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-[#EAF5FF] text-[#0756B9] group-hover:bg-[#0756B9] group-hover:text-white flex items-center justify-center transition-colors">
                        <DynamicIcon name={service.iconName} className="w-5 h-5" />
                      </div>
                      <span className="font-mono-tabular text-xs font-medium text-slate-400">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#092D57] group-hover:text-[#0756B9]">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-200/70 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0756B9]">
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Dedicated Agricultural Produce Division Link */}
          <Reveal className="mt-10">
            <div className="rounded-3xl bg-[#EAF5FF]/70 border border-[#0756B9]/15 p-7 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#31965B] text-white flex items-center justify-center shrink-0">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#31965B]">
                    Division 09 · Agricultural Produce
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#092D57] mt-0.5">
                    Agricultural Commodity Exports
                  </h3>
                  <p className="text-sm text-slate-700 mt-1 max-w-2xl">
                    Orenol Investment Limited also exports cocoa beans, cocoa powder, cashew nuts, shea oil, shea butter, almond seeds, ginger, sesame seeds, walnuts, and charcoal—alongside Zilova Nigeria Limited’s dedicated agricultural operations.
                  </p>
                </div>
              </div>
              <Link
                to="/products"
                className="rounded-full bg-[#092D57] hover:bg-[#0756B9] text-white font-semibold px-6 py-3 text-sm transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2"
              >
                <span>View Agricultural Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl font-bold text-[#092D57]">
              How We Work
            </h2>
            <p className="mt-2 text-slate-600">
              Consistent operational discipline from initial sourcing to final delivery.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((step) => (
              <Reveal key={step.number}>
                <div className="rounded-3xl bg-white border border-slate-200 p-7 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF5FF] text-[#0756B9] flex items-center justify-center">
                      <DynamicIcon name={step.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-slate-400">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#092D57]">
                    {step.number} – {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
