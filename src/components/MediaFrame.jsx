import { useState } from 'react';
import { Flame, Sprout } from 'lucide-react';

/**
 * Resilient media container ensuring zero broken image states.
 * Includes a bespoke visual surface for Hardwood Charcoal where
 * studio-grade natural vector textures supplement our 6-asset photograph library.
 */
export default function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  visualTheme = null,
  eager = false,
}) {
  const [failed, setFailed] = useState(false);

  if (visualTheme === 'charcoal') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#17212F] via-[#1E2B3D] to-[#092D57] flex items-center justify-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full object-cover opacity-90"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="emberGlow" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#31965B" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#0756B9" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#092D57" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="charcoalFacet1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#343D4B" />
              <stop offset="100%" stopColor="#141A23" />
            </linearGradient>
            <linearGradient id="charcoalFacet2" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#2A3340" />
              <stop offset="100%" stopColor="#0F141C" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#emberGlow)" />
          <g opacity="0.22" stroke="#EAF5FF" strokeWidth="0.6">
            <line x1="0" y1="60" x2="400" y2="60" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="240" x2="400" y2="240" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          {/* Stylized natural hardwood lump charcoal facets */}
          <polygon
            points="95,195 142,135 205,148 188,215 112,222"
            fill="url(#charcoalFacet1)"
            stroke="#4B5565"
            strokeWidth="1.2"
          />
          <polygon
            points="175,165 235,105 292,135 278,205 198,218"
            fill="url(#charcoalFacet2)"
            stroke="#526074"
            strokeWidth="1.2"
          />
          <polygon
            points="135,120 185,82 232,102 204,148 142,135"
            fill="#242C38"
            stroke="#465264"
            strokeWidth="1.2"
          />
          <polygon
            points="232,175 295,150 328,198 282,232 224,218"
            fill="#1D242E"
            stroke="#465264"
            strokeWidth="1.2"
          />
        </svg>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200/90 bg-[#092D57]/80 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-2">
          <span className="flex items-center gap-1.5 font-medium">
            <Flame className="w-3.5 h-3.5 text-[#31965B]" aria-hidden="true" />
            Export Hardwood Charcoal
          </span>
          <span className="font-mono-tabular text-[11px] text-[#EAF5FF]">
            Low Moisture · Screened
          </span>
        </div>
      </div>
    );
  }

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF5FF] to-[#F5F7FA] text-[#092D57] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-8 h-8 text-[#0756B9] mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAF5FF]/40 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
