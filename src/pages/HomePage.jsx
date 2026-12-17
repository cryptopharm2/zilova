import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, PackageCheck, Shield, Sprout } from 'lucide-react';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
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
  const featuredProducts = AGRICULTURAL_PRODUCTS.filter((p) =>
    ['cocoa-beans', 'cocoa-powder', 'cashew-nuts', 'shea-butter'].includes(p.slug)
  );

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
        description="Zilova Nigeria Limited connects Nigerian agricultural excellence to global markets—specializing in cocoa beans, cocoa powder, cashew nuts, shea oil, shea butter, almond seeds, ginger, sesame seeds, walnuts, and charcoal."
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

      {/* 2. EXECUTIVE OVERVIEW -> LINKS TO /about & /sustainability */}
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
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B3B1E] hover:bg-[#14532D] text-white font-semibold px-7 py-3.5 text-sm transition-colors"
                >
                  <span>Read Full About Us Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/sustainability"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-950/20 text-[#0B3B1E] hover:bg-[#F4F9F6] font-semibold px-6 py-3.5 text-sm transition-colors"
                >
                  <span>Explore Our Impact</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. FEATURED AGRICULTURAL PRODUCTS PREVIEW -> FULL CATALOG AT /products */}
      <section className="py-20 lg:py-24 bg-[#F4F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-semibold text-[#D9231E] mb-2">
                Featured Export Commodities
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B3B1E] text-balance">
                Premium African Agricultural Products
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600">
                A preview of our core commodities—led by Cocoa Beans and Cocoa Powder—prepared in bulk and containerized shipments. Visit the Products page to explore all ten export commodities.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#D9231E] hover:bg-[#0B3B1E] text-white font-semibold px-6 py-3 text-sm whitespace-nowrap shrink-0 transition-colors"
            >
              <span>View All 10 Products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, idx) => (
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
                        <span>Details</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY PARTNER WITH ZILOVA + WORKFLOW SNAPSHOT */}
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
                International food processors, roasters, and wholesale buyers partner with Zilova Nigeria Limited for verified Nigerian origins, clean grading, and dependable export delivery.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl bg-white/10 p-4 text-center">
                  <div className="font-display text-2xl font-bold text-white">
                    <AnimatedCounter target={10} />
                  </div>
                  <div className="text-[11px] text-emerald-100 mt-1">Commodities</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 text-center">
                  <div className="font-display text-2xl font-bold text-white">
                    <AnimatedCounter target={4} />
                  </div>
                  <div className="text-[11px] text-emerald-100 mt-1">Export Stages</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 text-center">
                  <div className="font-display text-2xl font-bold text-white">100%</div>
                  <div className="text-[11px] text-emerald-100 mt-1">Agricultural</div>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-white/90 pt-2">
                <li className="flex items-center gap-3">
                  <Shield className="w-4 h-4 text-[#FCA5A5] shrink-0" aria-hidden="true" />
                  <span>Direct farmer partnerships and farm-gate traceability</span>
                </li>
                <li className="flex items-center gap-3">
                  <Sprout className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                  <span>Four-stage sourcing, inspection, documentation &amp; shipping</span>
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

      {/* 5. HOW WE WORK + MULTI-PAGE PORTAL LINKS */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B3B1E]">
              How We Work
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              From farm-gate aggregation to destination port handover.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {WORKFLOW_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 60}>
                <div className="h-full rounded-3xl bg-[#F4F9F6] border border-emerald-950/10 p-7">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-white text-[#0B3B1E] flex items-center justify-center shadow-xs">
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

          {/* Dedicated Multi-Page Action Split: Export Quote (/contact) & Orenol (/orenol) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full rounded-3xl bg-[#EAF3EE] border border-[#0B3B1E]/15 p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#0B3B1E] text-white flex items-center justify-center mb-4">
                    <PackageCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0B3B1E]">
                    Looking for Reliable Agricultural Supply?
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                    Request bulk or containerized export quotes, moisture specifications, and shipping schedules directly on our Contact page.
                  </p>
                </div>
                <div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D9231E] hover:bg-[#0B3B1E] text-white font-semibold px-7 py-3.5 text-sm transition-colors"
                  >
                    <span>Go to Contact Page</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="h-full rounded-3xl bg-[#092D57] text-white p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#EAF5FF]/85 mb-3">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                    <span>Separate Legal Entity · {COMPANY_CONFIG.orenol.registrationNumber}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Orenol Investment Limited
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
                    Visit Orenol’s dedicated page for diversified investments and trading across Solid Minerals, Import &amp; Export, Engineering, Insurance, Sports, Entertainment, Marketing, and Private Investigation.
                  </p>
                </div>
                <div>
                  <Link
                    to="/orenol"
                    className="inline-flex items-center gap-2 rounded-full bg-white text-[#092D57] hover:bg-[#EAF5FF] font-semibold px-7 py-3.5 text-sm transition-colors"
                  >
                    <span>Open Orenol Investment Page</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
