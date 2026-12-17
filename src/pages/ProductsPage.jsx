import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PackageCheck } from 'lucide-react';
import PageBanner from '../components/PageBanner.jsx';
import PageMeta from '../components/PageMeta.jsx';
import MediaFrame from '../components/MediaFrame.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { AGRICULTURAL_PRODUCTS } from '../data/catalog.js';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Cocoa & Confectionery',
    'Tree Nuts & Kernels',
    'Natural Oils & Extracts',
    'Spices & Botanicals',
    'Oilseeds & Grains',
    'Hardwood Biomass Fuel',
  ];

  const filteredProducts =
    activeCategory === 'All'
      ? AGRICULTURAL_PRODUCTS
      : AGRICULTURAL_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      <PageMeta
        title="Agricultural Products | Zilova Nigeria Limited"
        description="Explore Nigerian agricultural commodities exported by Zilova Nigeria Limited: Cocoa Beans, Cocoa Powder, Cashew Nuts, Shea Oil, Shea Butter, Almond Seeds, Ginger, Sesame Seeds, Walnuts, and Charcoal."
      />

      <PageBanner
        eyebrow="Zilova Nigeria Limited · Agricultural Produce"
        title="Premium African Agricultural Products"
        description="Quality produce, responsibly sourced across Nigeria and prepared in bulk and containerized shipments for international buyers."
        breadcrumbs={[{ label: 'Agricultural Products' }]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter products by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-[#0B3B1E] text-white'
                      : 'bg-[#F4F9F6] text-slate-700 hover:bg-[#EAF3EE] hover:text-[#0B3B1E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="text-xs sm:text-sm text-slate-500">
              Showing <strong className="text-[#0B3B1E] font-mono-tabular">{filteredProducts.length}</strong> commodities · Bulk &amp; Containerized
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Reveal key={product.slug}>
                <article className="group bg-white rounded-3xl border border-emerald-950/10 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full">
                  <div className="h-52 w-full">
                    <MediaFrame
                      src={product.image}
                      alt={`${product.name} export commodity`}
                      visualTheme={product.visualTheme}
                      className="w-full h-full"
                      imgClassName={`${product.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500`}
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">{product.category}</div>
                      <h2 className="font-display text-xl font-bold text-[#0B3B1E]">
                        {product.name}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#14532D]">
                        {product.supplyMode}
                      </span>
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9231E] hover:text-[#0B3B1E]"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="rounded-3xl bg-[#F4F9F6] border border-emerald-950/10 p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EAF3EE] text-[#0B3B1E] flex items-center justify-center shrink-0">
                  <PackageCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0B3B1E]">
                    Looking for Reliable Agricultural Supply?
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
                    Zilova Nigeria Limited prepares all commodities in bulk and containerized shipments for international export.
                  </p>
                </div>
              </div>
              <Link
                to="/contact?topic=Bulk+%2F+Containerized+Export+Quote"
                className="rounded-full bg-[#D9231E] hover:bg-[#0B3B1E] text-white font-semibold px-7 py-3.5 text-sm transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
