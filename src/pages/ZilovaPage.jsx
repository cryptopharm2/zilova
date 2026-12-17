import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sprout, Truck } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
import { DynamicIcon } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { COMPANY_CONFIG } from '../config/companies.js';
import {
  AGRICULTURAL_PRODUCTS,
  MEDIA_ASSETS,
  WORKFLOW_STEPS,
} from '../data/catalog.js';

export default function ZilovaPage() {
  const pillars = [
    'Agricultural produce sourcing across prime Nigerian growing regions',
    'Direct farmer partnerships supporting yield quality and fair value',
    'Clean sorting, drying, grading, and agricultural processing',
    'International agricultural commodity exports in bulk & containers',
    'Export documentation, quality inspection, and maritime logistics',
  ];

  return (
    <div>
      <PageMeta
        title="Zilova Nigeria Limited (RC 1479488) | Agricultural Sourcing, Processing & Exports"
        description="Zilova Nigeria Limited is an independent Nigerian agricultural company focused strictly on produce sourcing, processing, farmer partnerships, and commodity exports."
      />

      <PageBanner
        eyebrow={`Independent Agricultural Entity · ${COMPANY_CONFIG.zilova.registrationNumber}`}
        title="Zilova Nigeria Limited"
        description="Agricultural Excellence. Global Reach. Dedicated exclusively to Nigerian agricultural produce sourcing, processing, farmer partnerships, and international commodity exports."
        breadcrumbs={[
          { label: 'Our Companies', to: '/companies' },
          { label: 'Zilova Nigeria Limited' },
        ]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <div className="text-xs font-semibold text-[#D9231E] mb-2">
              Strictly Agricultural Focus
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B3B1E]">
              Leading Nigerian Agricultural Identity with Global Standards
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {COMPANY_CONFIG.zilova.summary}
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Zilova Nigeria Limited is an independent legal entity separate from Orenol Investment Limited. Its operations are dedicated 100% to agriculture and agro-commodity supply chains.
            </p>

            <ul className="mt-6 space-y-3 text-sm sm:text-base text-slate-700">
              {pillars.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/contact?company=zilova"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9231E] hover:bg-[#0B3B1E] text-white font-semibold px-7 py-3.5 text-sm transition-colors"
              >
                <span>Request Agricultural Supply Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/sustainability"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-950/20 text-[#0B3B1E] hover:bg-[#F4F9F6] font-semibold px-6 py-3.5 text-sm transition-colors"
              >
                <span>Our Farmer Partnerships</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-3xl overflow-hidden shadow-sm border border-emerald-950/10">
              <MediaFrame
                src={MEDIA_ASSETS.heroFarmland}
                alt="Zilova Nigeria Limited agricultural cultivation and irrigation"
                className="w-full h-full min-h-[340px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-[#0B3B1E]">
                Agricultural Export Commodities
              </h2>
              <p className="mt-2 text-slate-600">
                Available in bulk and containerized shipments for international buyers.
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-semibold text-[#D9231E] hover:text-[#0B3B1E] inline-flex items-center gap-1.5"
            >
              <span>All Product Specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AGRICULTURAL_PRODUCTS.map((product) => (
              <Reveal key={product.slug}>
                <Link
                  to={`/products/${product.slug}`}
                  className="group block h-full bg-white rounded-3xl border border-emerald-950/10 overflow-hidden shadow-sm hover:shadow-md transition-all"
                >
                  <div className="h-44 w-full">
                    <MediaFrame
                      src={product.image}
                      alt={itemAlt(product.name)}
                      visualTheme={product.visualTheme}
                      className="w-full h-full"
                      imgClassName={`${product.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-[#0B3B1E] group-hover:text-[#D9231E]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl font-bold text-[#0B3B1E]">
              Zilova Export &amp; Quality Workflow
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((step) => (
              <Reveal key={step.number}>
                <div className="rounded-3xl bg-[#F4F9F6] border border-emerald-950/10 p-7 h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0B3B1E] flex items-center justify-center">
                      <DynamicIcon name={step.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-[#D9231E]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0B3B1E]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#EAF3EE]/80 border border-[#0B3B1E]/15 p-7 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#0B3B1E] text-white flex items-center justify-center shrink-0">
                <Sprout className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B3B1E]">
                  {COMPANY_CONFIG.zilova.name} ({COMPANY_CONFIG.zilova.registrationNumber})
                </h3>
                <p className="text-sm text-slate-700 mt-1">
                  {COMPANY_CONFIG.zilova.contact.address} · {COMPANY_CONFIG.zilova.contact.email} · {COMPANY_CONFIG.zilova.contact.phone}
                </p>
              </div>
            </div>
            <Link
              to="/contact?company=zilova"
              className="rounded-full bg-[#D9231E] text-white hover:bg-[#0B3B1E] font-semibold px-6 py-3 text-sm transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2"
            >
              <Truck className="w-4 h-4" />
              <span>Contact Zilova</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function itemAlt(name) {
  return `${name} agricultural export commodity`;
}
