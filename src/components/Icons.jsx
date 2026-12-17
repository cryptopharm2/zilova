import {
  Award,
  ClipboardCheck,
  FileCheck2,
  Film,
  Gem,
  Globe,
  Handshake,
  Layers,
  Megaphone,
  SearchCheck,
  ShieldCheck,
  Ship,
  Sprout,
  Trophy,
  Truck,
  Users,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  Ship,
  Gem,
  Trophy,
  Film,
  ShieldCheck,
  Wrench,
  Megaphone,
  SearchCheck,
  Award,
  Truck,
  Sprout,
  Globe,
  Layers,
  Handshake,
  Users,
  ClipboardCheck,
  FileCheck2,
};

export function DynamicIcon({ name, className = 'w-5 h-5' }) {
  const IconComponent = ICON_MAP[name] || Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}

export function ZilovaLogoMark({ className = 'w-10 h-8' }) {
  return (
    <svg
      viewBox="0 0 68 54"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Stylized crimson red 'A' matching reference */}
      <path
        d="M5 47L23 12H29.5L13 47H5Z"
        fill="#D9231E"
      />
      <path
        d="M15.5 33.5H31.5L29 39H12.5L15.5 33.5Z"
        fill="#D9231E"
      />
      <path
        d="M23.5 12H29.8L37 47H30L23.5 12Z"
        fill="#D9231E"
      />
      {/* Stylized deep forest green 'Z' with curved upper swoosh matching reference */}
      <path
        d="M28.5 15.5C35.5 7 47.5 3.5 55 5.5C57.5 6.2 58 8 55.5 9.5C50.5 12 46 13.8 43 15.5H58L35 41.5H58.5L55 47H23L46 21H31.5C29.5 21 28 18.2 28.5 15.5Z"
        fill="#0B3B1E"
      />
    </svg>
  );
}

export function BrandEmblem({ className = 'w-8 h-8', variant = 'light' }) {
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#0756B9';
  const accentColor = variant === 'light' ? '#EAF5FF' : '#31965B';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M18 9.5C13.5 12.2 11.5 16.5 12.5 21.5C15.5 21 19 19 21.5 15.5"
        stroke={accentColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12.5 24.5C16.5 24.5 21.5 22 24.5 16.5"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
