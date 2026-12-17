import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, CheckCircle2, Sprout } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
import GlobalReachVisual from '../components/GlobalReachVisual.jsx';
import { DynamicIcon } from '../components/Icons.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { COMPANY_CONFIG } from '../config/companies.js';
import { MEDIA_ASSETS, WHY_PARTNER_ITEMS } from '../data/catalog.js';

export default function AboutPage() {
  const agriculturalValues = WHY_PARTNER_ITEMS.filter(
    (item) => item.title !== 'Diversified Expertise'
  ).concat({
    title: 'Traceable Farm Origins',
    description:
      'Consistent farm-gate documentation and quality records from Nigerian harvests to port loading.',
    iconName: 'Sprout',
  });

  return (
    <div>
      <PageMeta
        title="About Us | Zilova Nigeria Limited (RC 1479488)"
        description="Learn about Zilova Nigeria Limited—an established Nigerian agricultural company focused strictly on produce sourcing, processing, farmer partnerships, and commodity exports."
      />

      <PageBanner
        eyebrow={`About Zilova Nigeria Limited · ${COMPANY_CONFIG.zilova.registrationNumber}`}
        title="Agricultural Excellence. Global Reach."
        description="Zilova Nigeria Limited is an established and internationally recognized Nigerian agricultural company dedicated strictly to sourcing, processing, and exporting African agricultural produce."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-3xl overflow-hidden shadow-sm border border-emerald-950/10">
              <MediaFrame
                src={MEDIA_ASSETS.storyAerialFarmland}
                alt="Zilova Nigeria Limited agricultural farmland"
                className="w-full h-full min-h-[340px]"
              />
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D9231E] mb-2">
              <Sprout className="w-4 h-4" />
              <span>Strictly Agricultural Focus</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0B3B1E]">
              Rooted in Nigerian Agriculture
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {COMPANY_CONFIG.zilova.summary}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm sm:text-base text-slate-700">
              {[
                'Direct farmer partnerships across major Nigerian crop belts',
                'Careful agricultural processing, cleaning, and moisture control',
                'Bulk and containerized exports of cocoa beans, cocoa powder, cashew nuts, shea oil, shea butter, almonds, ginger, sesame, walnuts, and charcoal',
                'International agricultural supply and dependable port logistics',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl font-bold text-[#0B3B1E]">
              Built on Trust. Driven by Excellence.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {agriculturalValues.map((item) => (
              <Reveal key={item.title}>
                <div className="rounded-3xl bg-white border border-emerald-950/10 p-7 h-full">
                  <div className="w-10 h-10 rounded-xl bg-[#EAF3EE] text-[#0B3B1E] flex items-center justify-center mb-4">
                    <DynamicIcon name={item.iconName} className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B3B1E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl font-bold text-[#0B3B1E]">
              From African Resources to Global Opportunities.
            </h2>
          </Reveal>
          <GlobalReachVisual theme="zilova" />
        </div>
      </section>

      <section className="py-14 bg-[#F4F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#EAF5FF] text-[#0756B9] flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#0756B9]">
                  Separate Legal Entity · {COMPANY_CONFIG.orenol.registrationNumber}
                </div>
                <h3 className="font-display text-xl font-bold text-[#092D57] mt-0.5">
                  Orenol Investment Limited
                </h3>
                <p className="text-sm text-slate-600 mt-1 max-w-xl">
                  For diversified investments and trading outside Zilova’s strictly agricultural mandate, visit Orenol Investment Limited’s dedicated corporate page.
                </p>
              </div>
            </div>
            <Link
              to="/orenol"
              className="inline-flex items-center gap-2 rounded-full bg-[#092D57] hover:bg-[#0756B9] text-white font-semibold px-6 py-3 text-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit Orenol Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#0B3B1E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold">
              Ready to Source Nigerian Agricultural Commodities?
            </h2>
            <p className="text-sm text-emerald-100 mt-1 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Connect with Zilova Nigeria Limited for bulk and containerized export supply.
            </p>
          </div>
          <Link
            to="/contact"
            className="rounded-full bg-[#D9231E] text-white hover:bg-white hover:text-[#0B3B1E] font-semibold px-7 py-3.5 text-sm transition-colors whitespace-nowrap"
          >
            Contact Zilova
          </Link>
        </div>
      </section>
    </div>
  );
}
