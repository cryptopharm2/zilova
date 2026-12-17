import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  theme = 'zilova',
}) {
  const gradientClass =
    theme === 'orenol'
      ? 'from-[#0756B9] via-[#064392] to-[#092D57]'
      : 'from-[#0B3B1E] via-[#124D29] to-[#072614]';

  return (
    <section
      className={`relative bg-gradient-to-br ${gradientClass} text-white pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden`}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-white/80"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <div className="text-xs sm:text-sm font-medium text-emerald-100/95 mb-2">
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl text-balance">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
