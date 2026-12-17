import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe, Handshake, ShieldCheck, Sprout } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { MEDIA_ASSETS } from '../data/catalog.js';

export default function SustainabilityPage() {
  const pillars = [
    {
      title: 'Direct Farmer Partnerships',
      description:
        'Working directly with Nigerian smallholder farmers and rural cooperatives to support consistent crop handling, post-harvest drying, and fair value.',
      icon: Handshake,
    },
    {
      title: 'Traceability & Crop Integrity',
      description:
        'Every lot of cocoa beans, cocoa powder, cashew nuts, ginger, sesame seeds, shea products, almonds, walnuts, and charcoal is tracked from sourcing origin through export preparation.',
      icon: ShieldCheck,
    },
    {
      title: 'Strengthening Food Supply Chains',
      description:
        'Reducing post-harvest losses through organized aggregation, moisture screening, and export-ready packaging for international markets.',
      icon: Sprout,
    },
    {
      title: 'Sustainable Rural Value',
      description:
        'Growing reliable market access for Nigerian farming communities while upholding clean processing and environmental responsibility.',
      icon: Globe,
    },
  ];

  return (
    <div>
      <PageMeta
        title="Our Impact & Sustainability | Zilova Nigeria Limited"
        description="How Zilova Nigeria Limited empowers local Nigerian farmers, strengthens agricultural supply chains, and delivers traceable African produce."
      />

      <PageBanner
        eyebrow="Zilova Nigeria Limited · Our Impact"
        title="Growing More Than Crops. Empowering Farming Communities."
        description="Responsible sourcing, direct farmer partnerships, and traceable agricultural supply chains across Nigeria."
        breadcrumbs={[{ label: 'Our Impact' }]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="h-full min-h-[340px] rounded-3xl overflow-hidden shadow-sm border border-emerald-950/10">
              <MediaFrame
                src={MEDIA_ASSETS.storyAerialFarmland}
                alt="Sustainable Nigerian agricultural cultivation"
                className="w-full h-full min-h-[340px]"
              />
            </div>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="text-xs font-semibold text-[#D9231E]">
              Farmer Partnerships &amp; Traceability
            </div>
            <h2 className="font-display text-3xl font-bold text-[#0B3B1E]">
              Responsible Nigerian Sourcing That Lasts
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              At Zilova Nigeria Limited, sustainable export performance starts at the farm gate. We invest time in direct relationships with growers, rural aggregators, and processing teams.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              By prioritizing clean post-harvest handling, transparent pricing, and structured quality checks, we help Nigerian agricultural produce meet international expectations while strengthening local livelihoods.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 pt-2">
              {[
                'Direct farmer engagement across key agricultural belts',
                'Careful moisture & impurity screening prior to export bagging',
                'Traceable origin documentation for international buyers',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#14532D] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F4F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl font-bold text-[#0B3B1E]">
              Four Pillars of Our Impact
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title}>
                  <div className="rounded-3xl bg-white border border-emerald-950/10 p-7 h-full">
                    <div className="w-11 h-11 rounded-2xl bg-[#EAF3EE] text-[#0B3B1E] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B3B1E]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#0B3B1E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold">
              Partner With Zilova on Responsible Sourcing
            </h2>
            <p className="text-sm text-emerald-100 mt-1">
              Connect with our agricultural team to discuss traceable Nigerian commodity supply.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#D9231E] text-white hover:bg-white hover:text-[#0B3B1E] font-semibold px-7 py-3.5 text-sm transition-colors whitespace-nowrap"
          >
            <span>Get In Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
