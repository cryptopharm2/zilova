import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, PackageCheck, Shield, Sprout } from 'lucide-react';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
import GlobalReachVisual from '../components/GlobalReachVisual.jsx';
import ContactFormSection from '../components/ContactFormSection.jsx';
import { DynamicIcon } from '../components/Icons.jsx';
import { AnimatedCounter, Reveal } from '../components/Reveal.jsx';
import { COMPANY_CONFIG } from '../config/companies.js';
import {
  AGRICULTURAL_PRODUCTS,
  MEDIA_ASSETS,
  WHY_PARTNER_ITEMS,
  WORKFLOW_STEPS,
} from '../data/catalog.js';

export default function HomePage() {
  const zilovaPartnerBenefits = WHY_PARTNER_ITEMS.filter(
    (item) => item.title !== 'Diversified Expertise'
  ).concat({
    title: 'Traceable Farm Origins',
    description:
      'Transparent farm-gate aggregation and batch documentation across every agricultural shipment.',
    iconName: 'Sprout',
  });

  return (
    <div>
      <PageMeta
        title="Zilova Nigeria Limited (RC 1479488) | Agricultural Sourcing, Processing & Commodity Exports"
        description="Zilova Nigeria Limited connects Nigerian agricultural excellence to global markets—specializing in cashew nuts, shea oil, shea butter, almond seeds, ginger, sesame seeds, walnuts, and charcoal."
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[680px] lg:min-h-[760px] flex items-center justify-center overflow-hidden bg-[#072614]">
        <img
          src={MEDIA_ASSETS.heroFarmland}
          alt="Expansive lush green farmland with modern agricultural irrigation under a bright blue sky"
          loading="eager"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#072614]/70 via-[#0B3B1E]/35 to-[#072614]/60"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center text-white">
          <div className="animate-hero-enter">
            <h1
              className="font-display font-bold tracking-tight text-white text-balance mx-auto"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)', lineHeight: 1.1 }}
            >
              Rooted in Africa. Trusted Worldwide.
            </h1>
            <p className="mt-4 font-display text-lg sm:text-xl lg:text-2xl font-medium text-[#EAF3EE] text-balance max-w-3xl mx-auto">
              Connecting African Agricultural Excellence to Global Markets.
            </p>
          </div>

          <p className="animate-hero-enter-delay-1 mt-5 text-sm sm:text-base lg:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Zilova Nigeria Limited is an established Nigerian agricultural company dedicated to produce sourcing, processing, farmer partnerships, and international commodity exports.
          </p>

          <div className="animate-hero-enter-delay-2 mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D9231E] hover:bg-[#B81C18] text-white font-semibold px-7 py-3.5 text-sm sm:text-base transition-all duration-200 shadow-md whitespace-nowrap"
            >
              <span>Discover Our Products</span>
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0B3B1E] hover:bg-[#EAF3EE] font-semibold px-7 py-3.5 text-sm sm:text-base transition-all duration-200 shadow-sm whitespace-nowrap"
            >
              <span>About Zilova</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. ZILOVA AGRICULTURAL INTRODUCTION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="h-full min-h-[340px] rounded-3xl overflow-hidden shadow-sm border border-emerald-950/10">
                <MediaFrame
                  src={MEDIA_ASSETS.storyAerialFarmland}
                  alt="Nigerian agricultural farmland and produce sourcing operations"
                  className="w-full h-full min-h-[340px]"
                />
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-xs font-semibold text-[#D9231E] mb-2">
                Zilova Nigeria Limited · {COMPANY_CONFIG.zilova.registrationNumber}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3B1E] text-balance">
                Agricultural Excellence. Global Reach.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                {COMPANY_CONFIG.zilova.summary}
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
                {[
                  'Agricultural produce sourcing',
                  'Agricultural commodity exports',
                  'Direct farmer partnerships',
                  'Agricultural processing & grading',
                  'Bulk & containerized shipping',
                  'International supply & logistics',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#14532D] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/companies/zilova"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B3B1E] hover:bg-[#14532D] text-white font-semibold px-7 py-3.5 text-sm transition-colors"
                >
                  <span>Explore Zilova Operations</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/sustainability"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-950/20 text-[#0B3B1E] hover:bg-[#F4F9F6] font-semibold px-6 py-3.5 text-sm transition-colors"
                >
                  <span>Our Farmer Partnerships</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. AGRICULTURAL PRODUCTS SECTION */}
      <section className="py-20 lg:py-24 bg-[#F4F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#D9231E] mb-2">
                Export Commodities
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3B1E] text-balance">
                Premium African Agricultural Products
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600">
                Quality produce, responsibly sourced by Zilova Nigeria Limited and prepared in bulk and containerized shipments for international markets.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3B1E] hover:text-[#D9231E] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View Full Product Catalog</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AGRICULTURAL_PRODUCTS.map((product, idx) => (
              <Reveal key={product.slug} delay={idx * 40}>
                <article className="group bg-white rounded-3xl border border-emerald-950/10 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full">
                  <div className="h-48 w-full overflow-hidden">
                    <MediaFrame
                      src={product.image}
                      alt={`${product.name} — Nigerian agricultural export`}
                      visualTheme={product.visualTheme}
                      className="w-full h-full"
                      imgClassName={`${product.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-105`}
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">
                        {product.category}
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B3B1E]">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#14532D]">
                        Bulk &amp; Containerized
                      </span>
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9231E] group-hover:text-[#0B3B1E] transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-3xl bg-white border border-emerald-950/10 p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EAF3EE] text-[#0B3B1E] flex items-center justify-center shrink-0">
                  <PackageCheck className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B3B1E]">
                    Looking for Reliable Agricultural Supply?
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 mt-1">
                    All commodities are available in bulk and containerized shipments for international export.
                  </p>
                </div>
              </div>
              <Link
                to="/contact?topic=Bulk+%2F+Containerized+Export+Quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D9231E] hover:bg-[#0B3B1E] text-white font-semibold px-7 py-3.5 text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. WHY PARTNER WITH ZILOVA (FOREST GREEN FEATURE SECTION) */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-[#0B3B1E] via-[#124D29] to-[#072614] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="text-xs font-semibold text-emerald-200">
                Why Partner With Zilova
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Built on Trust. Driven by Excellence.
              </h2>
              <p className="text-base text-emerald-50/90 leading-relaxed">
                International food processors, roasters, and wholesale buyers work with Zilova Nigeria Limited because every export lot is grounded in clean sourcing, strict inspection, and dependable shipping.
              </p>
              <ul className="space-y-3 text-sm text-white/90 pt-2">
                <li className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-[#FCA5A5] shrink-0" aria-hidden="true" />
                  <span>100% dedicated agricultural focus and commodity expertise</span>
                </li>
                <li className="flex items-center gap-3">
                  <Sprout className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                  <span>Direct Nigerian origin sourcing with farmer partnership accountability</span>
                </li>
                <li className="flex items-center gap-3">
                  <PackageCheck className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                  <span>Bulk &amp; containerized export readiness for global buyers</span>
                </li>
              </ul>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {zilovaPartnerBenefits.slice(0, 6).map((item, idx) => (
                <Reveal key={item.title} delay={idx * 45}>
                  <div className="h-full rounded-2xl bg-white text-[#17212F] p-6 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0B3B1E] flex items-center justify-center mb-4">
                      <DynamicIcon name={item.iconName} className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0B3B1E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW WE WORK & STRUCTURAL HIGHLIGHTS */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            <Reveal>
              <div className="rounded-2xl bg-[#EAF3EE] p-6 text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#0B3B1E]">
                  <AnimatedCounter target={8} />
                </div>
                <div className="mt-1.5 text-xs sm:text-sm font-medium text-slate-700">
                  Core Agricultural Export Commodities
                </div>
              </div>
            </Reveal>
            <Reveal delay={60}>
              <div className="rounded-2xl bg-[#F4F9F6] border border-emerald-950/10 p-6 text-center">
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#D9231E]">
                  <AnimatedCounter target={4} />
                </div>
                <div className="mt-1.5 text-xs sm:text-sm font-medium text-slate-700">
                  Verified Export Execution Stages
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-2xl bg-[#EAF3EE]/70 p-6 text-center">
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B3B1E] font-mono-tabular py-0.5">
                  {COMPANY_CONFIG.zilova.registrationNumber}
                </div>
                <div className="mt-1.5 text-xs sm:text-sm font-medium text-slate-700">
                  Registered Nigerian Company
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B3B1E]">
              How We Work
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              From farm-gate aggregation to destination port handover.
            </p>
          </Reveal>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-14 left-16 right-16 h-px bg-emerald-950/15"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {WORKFLOW_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 60}>
                  <div className="h-full rounded-3xl bg-white border border-emerald-950/10 p-7 shadow-sm hover:shadow-md transition-shadow relative">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#EAF3EE] text-[#0B3B1E] flex items-center justify-center">
                        <DynamicIcon name={step.iconName} className="w-5 h-5" />
                      </div>
                      <span className="font-mono-tabular text-sm font-semibold text-[#D9231E]">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B3B1E]">
                      {step.number} – {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. STANDALONE DEDICATED PORTAL CALLOUT FOR ORENOL INVESTMENT LIMITED */}
      <section className="py-16 bg-[#F4F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-[#092D57] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#EAF5FF]/90">
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Separate Legal Entity · {COMPANY_CONFIG.orenol.registrationNumber}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Looking for Orenol Investment Limited?
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  Orenol Investment Limited operates independently as a diversified Nigerian investment and trading company across Import &amp; Export, Agricultural Produce, Solid Minerals, Sports Management, Entertainment, Insurance Brokerage, Engineering, Marketing, and Private Investigation.
                </p>
              </div>
              <Link
                to="/orenol"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[#092D57] hover:bg-[#EAF5FF] font-semibold px-7 py-3.5 text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Visit Orenol Investment Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. GLOBAL REACH */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-10">
            <div className="text-xs font-semibold text-[#D9231E] mb-2">
              Our Global Reach
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3B1E] text-balance">
              From African Resources to Global Opportunities.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Anchored in Nigeria, Zilova Nigeria Limited supplies international buyers across Sub-Saharan Africa, Europe, and global trade partnerships with dependable agricultural exports.
            </p>
          </Reveal>

          <Reveal>
            <GlobalReachVisual theme="zilova" />
          </Reveal>
        </div>
      </section>

      {/* 8. ZILOVA CONTACT SECTION */}
      <section className="py-20 lg:py-24 bg-[#F4F9F6]" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-semibold text-[#D9231E] mb-2">
              Agricultural Export Enquiries
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3B1E]">
              Connect With Zilova Nigeria Limited
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Request product specifications, bulk availability, or containerized shipping quotes for Nigerian agricultural commodities.
            </p>
          </Reveal>

          <Reveal>
            <ContactFormSection defaultCompany="zilova" lockCompany={true} showMap={false} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
