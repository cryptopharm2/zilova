import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Mail, MapPin, Phone } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
import GlobalReachVisual from '../components/GlobalReachVisual.jsx';
import ContactFormSection from '../components/ContactFormSection.jsx';
import { DynamicIcon } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { COMPANY_CONFIG } from '../config/companies.js';
import {
  AGRICULTURAL_PRODUCTS,
  MEDIA_ASSETS,
  MISSION_VISION,
  ORENOL_SERVICES,
  ORENOL_STORY_PARAGRAPHS,
} from '../data/catalog.js';

export default function OrenolPage() {
  const { orenol } = COMPANY_CONFIG;

  return (
    <div>
      <PageMeta
        title="Orenol Investment Limited (RC 8354241) | Rooted in Africa. Trusted Worldwide."
        description="Orenol Investment Limited (RC 8354241) is an independent diversified Nigerian investment and trading company operating across Import & Export, Agricultural Produce, Solid Minerals, Sports Management, Entertainment, Insurance Brokerage, Engineering, Marketing, and Private Investigation."
      />

      <PageBanner
        theme="orenol"
        eyebrow={`Independent Corporate Entity · ${orenol.registrationNumber}`}
        title="Orenol Investment Limited"
        description="Rooted in Africa. Trusted Worldwide. A diversified Nigerian investment and trading company bridging local agricultural, mineral, and professional capabilities with global opportunities."
        breadcrumbs={[{ label: 'Orenol Investment Limited' }]}
      />

      {/* Corporate Overview & Abuja Office */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <Reveal className="lg:col-span-7 flex flex-col justify-center">
            <div className="text-xs font-semibold text-[#0756B9] mb-2">
              Diversified Nigerian Enterprise
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#092D57]">
              Diversified Investments. Endless Possibilities.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {orenol.summary}
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Orenol Investment Limited operates as a completely separate legal entity from Zilova Nigeria Limited, combining international commodity trading with eight specialized professional and industrial divisions.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F5F7FA] border border-slate-200 rounded-2xl p-5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0756B9] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#092D57] text-xs">Head Office</div>
                  <div className="text-slate-600 text-xs mt-0.5">{orenol.contact.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#0756B9] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#092D57] text-xs">Email</div>
                  <a
                    href={`mailto:${orenol.contact.email}`}
                    className="text-slate-600 hover:text-[#0756B9] text-xs mt-0.5 break-all inline-block"
                  >
                    {orenol.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#0756B9] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#092D57] text-xs">Phone</div>
                  <a
                    href={`tel:${orenol.contact.phone}`}
                    className="text-slate-600 hover:text-[#0756B9] text-xs font-mono-tabular mt-0.5 inline-block"
                  >
                    {orenol.contact.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#orenol-contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#092D57] hover:bg-[#0756B9] text-white font-semibold px-7 py-3.5 text-sm transition-colors"
              >
                <span>Contact Orenol Directly</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 text-[#092D57] hover:bg-slate-50 font-semibold px-6 py-3.5 text-sm transition-colors"
              >
                <span>All Division Details</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="h-full min-h-[340px] rounded-3xl overflow-hidden shadow-sm border border-slate-200">
              <MediaFrame
                src={MEDIA_ASSETS.exportCargoPort}
                alt="Orenol Investment Limited international export logistics"
                className="w-full h-full min-h-[340px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Orenol Diversified Business Services */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <div className="text-xs font-semibold text-[#0756B9] mb-2">
              Beyond Agriculture. Beyond Boundaries.
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#092D57]">
              Orenol Business Divisions
            </h2>
            <p className="mt-2 text-slate-600">
              Discover the diversified services and investment solutions offered by Orenol Investment Limited.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ORENOL_SERVICES.map((service) => (
              <Reveal key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex flex-col justify-between h-full rounded-3xl bg-white border border-slate-200/80 hover:border-[#0756B9]/35 p-7 transition-all hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#EAF5FF] text-[#0756B9] group-hover:bg-[#0756B9] group-hover:text-white flex items-center justify-center transition-colors">
                        <DynamicIcon name={service.iconName} className="w-5 h-5" />
                      </div>
                      <span className="font-mono-tabular text-xs text-slate-400">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#092D57] group-hover:text-[#0756B9]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0756B9]">
                    <span>View Division</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Orenol Agricultural Produce Trading */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-semibold text-[#31965B] mb-1">
                Orenol Agricultural Produce Trading
              </div>
              <h2 className="font-display text-3xl font-bold text-[#092D57]">
                Agricultural Export Commodities
              </h2>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Available in bulk and containerized shipments for buyers across Europe and Sub-Saharan Africa.
              </p>
            </div>
            <a
              href="#orenol-contact"
              className="text-sm font-semibold text-[#0756B9] hover:text-[#092D57] inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Request Orenol Export Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {AGRICULTURAL_PRODUCTS.map((product) => (
              <div
                key={product.slug}
                className="rounded-3xl bg-[#F5F7FA] border border-slate-200/80 overflow-hidden flex flex-col"
              >
                <div className="h-40 w-full">
                  <MediaFrame
                    src={product.image}
                    alt={`${product.name} supplied by Orenol Investment Limited`}
                    visualTheme={product.visualTheme}
                    className="w-full h-full"
                    imgClassName={product.imagePosition || 'object-center'}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-base text-[#092D57]">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="text-[11px] font-medium text-[#31965B] mt-3">
                    Bulk &amp; Containerized
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Orenol Story */}
      <section className="py-16 lg:py-20 bg-[#092D57] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-3xl overflow-hidden border border-white/10">
              <MediaFrame
                src={MEDIA_ASSETS.storyAerialFarmland}
                alt="Orenol Investment Limited agricultural sourcing origins"
                className="w-full h-full min-h-[340px]"
              />
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-xs text-[#EAF5FF]/85 mb-3">
              <Building2 className="w-4 h-4" />
              <span>Our Story · Orenol Investment Limited ({orenol.registrationNumber})</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-5">
              It Starts at the Farm.
            </h2>
            <div className="space-y-3.5 text-sm sm:text-base text-slate-200 leading-relaxed">
              {ORENOL_STORY_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === ORENOL_STORY_PARAGRAPHS.length - 1
                      ? 'font-display font-bold text-[#EAF5FF] text-lg pt-2'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal>
            <div className="rounded-3xl bg-[#F5F7FA] border border-slate-200 p-8 sm:p-10 h-full">
              <div className="text-xs font-semibold text-[#0756B9] mb-2">Mission</div>
              <h3 className="font-display text-2xl font-bold text-[#092D57] mb-3">
                Delivering Standards Across Trade &amp; Services
              </h3>
              <p className="text-slate-700 leading-relaxed">{MISSION_VISION.mission}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="rounded-3xl bg-[#EAF5FF]/70 border border-[#0756B9]/15 p-8 sm:p-10 h-full">
              <div className="text-xs font-semibold text-[#31965B] mb-2">Vision</div>
              <h3 className="font-display text-2xl font-bold text-[#092D57] mb-3">
                Bridging Local Resources with Global Opportunities
              </h3>
              <p className="text-slate-700 leading-relaxed">{MISSION_VISION.vision}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-16 lg:py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl font-bold text-[#092D57]">
              From African Resources to Global Opportunities.
            </h2>
          </Reveal>
          <GlobalReachVisual theme="orenol" />
        </div>
      </section>

      {/* Dedicated Orenol Contact & Abuja Map */}
      <section className="py-16 lg:py-20 bg-white" id="orenol-contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-semibold text-[#0756B9] mb-2">
              Orenol Investment Limited · {orenol.registrationNumber}
            </div>
            <h2 className="font-display text-3xl font-bold text-[#092D57]">
              Contact Orenol in Abuja
            </h2>
            <p className="mt-2 text-slate-600">
              Reach our Abuja corporate team directly for trade, minerals, agricultural exports, or diversified professional services.
            </p>
          </Reveal>
          <ContactFormSection defaultCompany="orenol" lockCompany={true} showMap={true} />
        </div>
      </section>
    </div>
  );
}
