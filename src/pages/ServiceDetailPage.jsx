import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { DynamicIcon } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { ORENOL_SERVICES } from '../data/catalog.js';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = ORENOL_SERVICES.find((item) => item.slug === slug);

  if (!service) {
    return (
      <div>
        <PageMeta
          title="Service Not Found | Orenol Investment Limited"
          description="The requested service division could not be found."
        />
        <PageBanner
          eyebrow="Orenol Investment Limited"
          title="Service Division Not Found"
          description="Explore all diversified divisions operated by Orenol Investment Limited."
          breadcrumbs={[
            { label: 'Our Services', to: '/services' },
            { label: 'Not Found' },
          ]}
        />
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full bg-[#0756B9] text-white font-semibold px-6 py-3 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>
        </div>
      </div>
    );
  }

  const others = ORENOL_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <div>
      <PageMeta
        title={`${service.name} | Orenol Investment Limited (RC 8354241)`}
        description={service.shortDescription}
      />

      <PageBanner
        theme="orenol"
        eyebrow={`Orenol Investment Limited · RC 8354241 · Division ${service.number}`}
        title={service.name}
        description={service.shortDescription}
        breadcrumbs={[
          { label: 'Our Services', to: '/services' },
          { label: service.name },
        ]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-[#EAF5FF] text-[#0756B9] flex items-center justify-center">
              <DynamicIcon name={service.iconName} className="w-7 h-7" />
            </div>
            <h2 className="font-display text-3xl font-bold text-[#092D57]">
              Scope &amp; Operational Approach
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {service.fullDescription}
            </p>

            <div className="rounded-3xl bg-[#F5F7FA] border border-slate-200/80 p-7">
              <h3 className="font-display text-lg font-bold text-[#092D57] mb-4">
                Key Capabilities
              </h3>
              <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#0756B9] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="rounded-3xl bg-[#092D57] text-white p-8 space-y-6">
              <div>
                <div className="text-xs font-medium text-[#EAF5FF]/80 mb-1">
                  Client Alignment
                </div>
                <h3 className="font-display text-xl font-bold">Who We Serve</h3>
                <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                  {service.idealFor}
                </p>
              </div>

              <div className="pt-5 border-t border-white/15">
                <div className="text-xs text-[#EAF5FF]/80 mb-1">Corporate Entity</div>
                <div className="font-display font-bold text-base">
                  Orenol Investment Limited
                </div>
                <div className="font-mono-tabular text-xs text-slate-300 mt-0.5">
                  Registration Number: RC 8354241
                </div>
              </div>

              <Link
                to={`/contact?company=orenol&topic=${encodeURIComponent(service.name)}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#092D57] hover:bg-[#EAF5FF] font-semibold px-6 py-3.5 text-sm transition-colors"
              >
                <span>Enquire About {service.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other Orenol Services */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-[#092D57]">
              More Orenol Services
            </h2>
            <Link to="/services" className="text-sm font-semibold text-[#0756B9] hover:text-[#092D57]">
              All Divisions
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="rounded-3xl bg-white border border-slate-200 p-6 hover:border-[#0756B9]/35 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EAF5FF] text-[#0756B9] flex items-center justify-center mb-4">
                  <DynamicIcon name={item.iconName} className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[#092D57]">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600">{item.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
