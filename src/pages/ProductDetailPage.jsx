import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Package, ShieldCheck, Ship } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { AGRICULTURAL_PRODUCTS } from '../data/catalog.js';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = AGRICULTURAL_PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div>
        <PageMeta
          title="Product Not Found | Zilova Nigeria Limited"
          description="The requested agricultural product could not be found."
        />
        <PageBanner
          eyebrow="Agricultural Products"
          title="Commodity Not Found"
          description="Explore our full catalog of Nigerian agricultural products prepared for international export."
          breadcrumbs={[
            { label: 'Products', to: '/products' },
            { label: 'Not Found' },
          ]}
        />
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B3B1E] text-white font-semibold px-6 py-3 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Products</span>
          </Link>
        </div>
      </div>
    );
  }

  const related = AGRICULTURAL_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div>
      <PageMeta
        title={`${product.name} Export | Zilova Nigeria Limited`}
        description={product.shortDescription}
      />

      <PageBanner
        eyebrow={`Zilova Nigeria Limited · ${product.category}`}
        title={product.name}
        description={product.shortDescription}
        breadcrumbs={[
          { label: 'Agricultural Products', to: '/products' },
          { label: product.name },
        ]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-emerald-950/10 shadow-sm h-[340px] sm:h-[420px]">
                <MediaFrame
                  src={product.image}
                  alt={`${product.name} export grade agricultural produce`}
                  visualTheme={product.visualTheme}
                  className="w-full h-full"
                  imgClassName={product.imagePosition || 'object-center'}
                />
              </div>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B3B1E]">
                  Commodity Overview
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {product.fullDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-[#F4F9F6] border border-emerald-950/10 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#D9231E] mb-1.5">
                    <Ship className="w-4 h-4" />
                    <span>Shipment Mode</span>
                  </div>
                  <div className="text-sm font-medium text-[#0B3B1E]">{product.supplyMode}</div>
                </div>
                <div className="rounded-2xl bg-[#F4F9F6] border border-emerald-950/10 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#14532D] mb-1.5">
                    <Package className="w-4 h-4" />
                    <span>Origin</span>
                  </div>
                  <div className="text-sm font-medium text-[#0B3B1E]">{product.origin}</div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#EAF3EE]/70 border border-[#0B3B1E]/15 p-5 space-y-3">
                <div>
                  <div className="text-xs font-semibold text-[#0B3B1E]">Available Export Forms</div>
                  <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
                    {product.exportForms.map((form) => (
                      <li key={form} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#14532D] shrink-0" />
                        <span>{form}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t border-[#0B3B1E]/10">
                  <div className="text-xs font-semibold text-[#0B3B1E]">Export Packaging</div>
                  <p className="text-sm text-slate-700 mt-1">{product.packaging}</p>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-base text-[#0B3B1E] mb-2">
                  Commercial Applications
                </h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#14532D] shrink-0" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/contact?company=zilova&topic=${encodeURIComponent(
                    `Agricultural Export — ${product.name}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9231E] hover:bg-[#0B3B1E] text-white font-semibold px-7 py-3.5 text-sm transition-colors"
                >
                  <span>Request Export Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-950/20 text-[#0B3B1E] hover:bg-[#F4F9F6] font-semibold px-6 py-3.5 text-sm transition-colors"
                >
                  <span>Browse All Commodities</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F4F9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0B3B1E]">
              Other Agricultural Commodities
            </h2>
            <Link
              to="/products"
              className="text-sm font-semibold text-[#D9231E] hover:text-[#0B3B1E]"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group bg-white rounded-3xl border border-emerald-950/10 overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <div className="h-44 w-full">
                  <MediaFrame
                    src={item.image}
                    alt={item.name}
                    visualTheme={item.visualTheme}
                    className="w-full h-full"
                    imgClassName={`${item.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#0B3B1E] group-hover:text-[#D9231E]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                    {item.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
