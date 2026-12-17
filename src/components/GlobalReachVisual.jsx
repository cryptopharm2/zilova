import { MEDIA_ASSETS } from '../data/catalog.js';
import MediaFrame from './MediaFrame.jsx';

export default function GlobalReachVisual({ theme = 'zilova' }) {
  const isOrenol = theme === 'orenol';
  const cardBg = isOrenol ? 'bg-[#092D57]' : 'bg-[#0B3B1E]';
  const accentLabel = isOrenol ? 'text-[#EAF5FF]/80' : 'text-emerald-100/85';
  const nodeColor = isOrenol ? '#0756B9' : '#14532D';
  const originColor = isOrenol ? '#31965B' : '#D9231E';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 min-h-[320px]">
        <MediaFrame
          src={MEDIA_ASSETS.exportCargoPort}
          alt="International containerized agricultural commodity exports at maritime terminal"
          className="w-full h-full min-h-[320px]"
        />
      </div>

      <div className={`lg:col-span-5 rounded-3xl ${cardBg} text-white p-7 sm:p-8 flex flex-col justify-between`}>
        <div>
          <div className={`text-xs font-medium ${accentLabel} mb-2`}>
            Export &amp; Trade Corridors
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-4">
            Bridging African Origins &amp; Global Markets
          </h3>
        </div>

        <div className="my-4 bg-white/[0.05] border border-white/12 rounded-2xl p-4">
          <svg
            viewBox="0 0 360 190"
            className="w-full h-auto"
            role="img"
            aria-label="Trade corridors connecting Nigeria, Sub-Saharan Africa, Europe, and International Business Partnerships"
          >
            <g stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1">
              <line x1="20" y1="45" x2="340" y2="45" />
              <line x1="20" y1="95" x2="340" y2="95" />
              <line x1="20" y1="145" x2="340" y2="145" />
            </g>

            <path
              d="M95,125 Q140,45 190,42"
              fill="none"
              stroke="#EAF3EE"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <path
              d="M95,125 Q165,155 245,138"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="2"
            />
            <path
              d="M95,125 Q210,85 305,78"
              fill="none"
              stroke="#F87171"
              strokeWidth="2"
            />

            <g>
              <circle cx="95" cy="125" r="7" fill={originColor} stroke="#FFFFFF" strokeWidth="2" />
              <text x="95" y="152" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
                Nigeria
              </text>
            </g>

            <g>
              <circle cx="190" cy="42" r="6" fill={nodeColor} stroke="#FFFFFF" strokeWidth="2" />
              <text x="190" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
                Europe
              </text>
            </g>

            <g>
              <circle cx="245" cy="138" r="6" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="245" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
                Sub-Saharan Africa
              </text>
            </g>

            <g>
              <circle cx="305" cy="78" r="6" fill={nodeColor} stroke="#FFFFFF" strokeWidth="2" />
              <text x="292" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
                Global Partners
              </text>
            </g>
          </svg>
        </div>

        <ul className="grid grid-cols-2 gap-3 text-xs sm:text-sm text-white/90 pt-2">
          <li className="border border-white/15 rounded-xl px-3.5 py-2.5 bg-white/[0.04]">
            Nigeria (Primary Origin)
          </li>
          <li className="border border-white/15 rounded-xl px-3.5 py-2.5 bg-white/[0.04]">
            Sub-Saharan Africa
          </li>
          <li className="border border-white/15 rounded-xl px-3.5 py-2.5 bg-white/[0.04]">
            Europe
          </li>
          <li className="border border-white/15 rounded-xl px-3.5 py-2.5 bg-white/[0.04]">
            International Partnerships
          </li>
        </ul>
      </div>
    </div>
  );
}
