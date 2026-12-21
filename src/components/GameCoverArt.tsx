import { useState } from 'react';
import type { CoverMotif } from '../types/game';

interface GameCoverArtProps {
  src?: string;
  alt: string;
  titleEn: string;
  motif: CoverMotif;
  accentFrom: string;
  accentTo: string;
  className?: string;
  priority?: boolean;
}

function MotifIllustration({ motif }: { motif: CoverMotif }) {
  switch (motif) {
    case 'witcher':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <defs>
            <linearGradient id="wm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path d="M160 22 L196 58 L160 156 L124 58 Z" fill="none" stroke="url(#wm)" strokeWidth="1.6" />
          <path d="M112 36 L142 64 L126 118" fill="none" stroke="#60a5fa" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M208 36 L178 64 L194 118" fill="none" stroke="#a78bfa" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="88" y1="145" x2="232" y2="145" stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="160" cy="70" r="10" fill="none" stroke="#bfdbfe" strokeOpacity="0.45" strokeWidth="1.4" />
        </svg>
      );
    case 'rocket':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <circle cx="160" cy="90" r="50" fill="none" stroke="#60a5fa" strokeOpacity="0.4" strokeWidth="1.6" />
          <circle cx="160" cy="90" r="24" fill="none" stroke="#a78bfa" strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M40 128 Q160 40 280 128" fill="none" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="160" y1="22" x2="160" y2="158" stroke="#60a5fa" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      );
    case 'forza':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <path d="M24 142 L138 72 L182 72 L296 142" fill="none" stroke="#60a5fa" strokeOpacity="0.4" strokeWidth="1.4" />
          <path d="M72 142 L148 78 M248 142 L172 78" fill="none" stroke="#a78bfa" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="40" y1="108" x2="280" y2="108" stroke="#93c5fd" strokeOpacity="0.18" strokeWidth="1" />
          <path d="M160 72 L160 156" stroke="#c4b5fd" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="8 6" />
        </svg>
      );
    case 'halo':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-60" aria-hidden="true">
          <ellipse cx="160" cy="90" rx="108" ry="38" transform="rotate(-14 160 90)" fill="none" stroke="#60a5fa" strokeOpacity="0.5" strokeWidth="2.2" />
          <ellipse cx="160" cy="90" rx="92" ry="30" transform="rotate(-14 160 90)" fill="none" stroke="#93c5fd" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="222" cy="60" r="6" fill="#93c5fd" fillOpacity="0.45" />
        </svg>
      );
    case 'gears':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-50" aria-hidden="true">
          <circle cx="160" cy="90" r="42" fill="none" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="10 7" />
          <circle cx="160" cy="90" r="24" fill="none" stroke="#60a5fa" strokeOpacity="0.38" strokeWidth="1.6" />
          <line x1="84" y1="90" x2="236" y2="90" stroke="#94a3b8" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      );
    case 'tlou':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <path d="M160 32 C188 64 202 98 160 148 C118 98 132 64 160 32 Z" fill="none" stroke="#60a5fa" strokeOpacity="0.4" strokeWidth="1.4" />
          <path d="M160 44 L160 142 M160 76 L180 62 M160 96 L140 82 M160 112 L176 100" fill="none" stroke="#93c5fd" strokeOpacity="0.32" strokeWidth="1.1" />
          <circle cx="96" cy="62" r="2" fill="#93c5fd" fillOpacity="0.6" />
          <circle cx="228" cy="112" r="2.4" fill="#a78bfa" fillOpacity="0.55" />
          <circle cx="212" cy="54" r="1.8" fill="#bfdbfe" fillOpacity="0.5" />
        </svg>
      );
    case 'gow':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <path d="M160 24 L208 62 L160 156 L112 62 Z" fill="none" stroke="#60a5fa" strokeOpacity="0.42" strokeWidth="1.6" />
          <line x1="160" y1="24" x2="160" y2="156" stroke="#93c5fd" strokeOpacity="0.38" strokeWidth="1.4" />
          <line x1="112" y1="62" x2="208" y2="62" stroke="#93c5fd" strokeOpacity="0.28" strokeWidth="1.2" />
          <path d="M132 94 L160 76 L188 94" fill="none" stroke="#bfdbfe" strokeOpacity="0.38" strokeWidth="1.2" />
        </svg>
      );
    case 'spiderman':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-50" aria-hidden="true">
          <circle cx="160" cy="90" r="22" fill="none" stroke="#60a5fa" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="160" cy="90" r="46" fill="none" stroke="#60a5fa" strokeOpacity="0.32" strokeWidth="1" />
          <circle cx="160" cy="90" r="74" fill="none" stroke="#a78bfa" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="60" y1="24" x2="260" y2="156" stroke="#93c5fd" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="260" y1="24" x2="60" y2="156" stroke="#93c5fd" strokeOpacity="0.25" strokeWidth="1" />
          <line x1="160" y1="10" x2="160" y2="170" stroke="#93c5fd" strokeOpacity="0.2" strokeWidth="1" />
        </svg>
      );
    case 'valorant':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <path d="M98 44 L156 138 L130 138 L86 68 Z" fill="none" stroke="#f87171" strokeOpacity="0.55" strokeWidth="1.8" />
          <path d="M222 44 L166 138 L192 138 L234 68 Z" fill="none" stroke="#f87171" strokeOpacity="0.4" strokeWidth="1.6" />
          <line x1="160" y1="22" x2="160" y2="158" stroke="#fca5a5" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="5 6" />
          <circle cx="160" cy="90" r="56" fill="none" stroke="#94a3b8" strokeOpacity="0.18" strokeWidth="1" />
        </svg>
      );
    case 'cs2':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <circle cx="160" cy="90" r="46" fill="none" stroke="#f59e0b" strokeOpacity="0.48" strokeWidth="1.6" />
          <circle cx="160" cy="90" r="14" fill="none" stroke="#fbbf24" strokeOpacity="0.5" strokeWidth="1.4" />
          <line x1="100" y1="90" x2="140" y2="90" stroke="#fcd34d" strokeOpacity="0.55" strokeWidth="1.8" />
          <line x1="180" y1="90" x2="220" y2="90" stroke="#fcd34d" strokeOpacity="0.55" strokeWidth="1.8" />
          <line x1="160" y1="30" x2="160" y2="70" stroke="#fcd34d" strokeOpacity="0.55" strokeWidth="1.8" />
          <line x1="160" y1="110" x2="160" y2="150" stroke="#fcd34d" strokeOpacity="0.55" strokeWidth="1.8" />
        </svg>
      );
    case 'warzone':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <circle cx="160" cy="90" r="62" fill="none" stroke="#38bdf8" strokeOpacity="0.3" strokeWidth="1.4" strokeDasharray="8 6" />
          <circle cx="160" cy="90" r="36" fill="none" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="1.4" />
          <line x1="76" y1="90" x2="244" y2="90" stroke="#60a5fa" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="160" y1="18" x2="160" y2="162" stroke="#60a5fa" strokeOpacity="0.22" strokeWidth="1" />
          <path d="M160 66 L170 98 L160 92 L150 98 Z" fill="none" stroke="#e0f2fe" strokeOpacity="0.55" strokeWidth="1.4" />
        </svg>
      );
    case 'eafc':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-50" aria-hidden="true">
          <rect x="64" y="34" width="192" height="112" rx="4" fill="none" stroke="#34d399" strokeOpacity="0.42" strokeWidth="1.5" />
          <line x1="160" y1="34" x2="160" y2="146" stroke="#6ee7b7" strokeOpacity="0.36" strokeWidth="1.3" />
          <circle cx="160" cy="90" r="24" fill="none" stroke="#6ee7b7" strokeOpacity="0.45" strokeWidth="1.4" />
          <rect x="64" y="64" width="28" height="52" fill="none" stroke="#34d399" strokeOpacity="0.34" strokeWidth="1.2" />
          <rect x="228" y="64" width="28" height="52" fill="none" stroke="#34d399" strokeOpacity="0.34" strokeWidth="1.2" />
        </svg>
      );
    case 're4':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <polygon points="160,28 206,48 224,90 206,132 160,152 114,132 96,90 114,48" fill="none" stroke="#ef4444" strokeOpacity="0.45" strokeWidth="1.6" />
          <line x1="160" y1="28" x2="160" y2="152" stroke="#fca5a5" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="96" y1="90" x2="224" y2="90" stroke="#fca5a5" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="160" cy="90" r="18" fill="none" stroke="#f87171" strokeOpacity="0.52" strokeWidth="1.5" />
        </svg>
      );
    case 'zelda':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-60" aria-hidden="true">
          <polygon points="160,28 192,84 128,84" fill="none" stroke="#fbbf24" strokeOpacity="0.58" strokeWidth="1.8" />
          <polygon points="128,86 160,142 96,142" fill="none" stroke="#fbbf24" strokeOpacity="0.5" strokeWidth="1.8" />
          <polygon points="192,86 224,142 160,142" fill="none" stroke="#fbbf24" strokeOpacity="0.5" strokeWidth="1.8" />
          <circle cx="160" cy="96" r="58" fill="none" stroke="#fde68a" strokeOpacity="0.16" strokeWidth="1" />
        </svg>
      );
    case 'bg3':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <polygon points="160,24 214,56 214,124 160,156 106,124 106,56" fill="none" stroke="#c084fc" strokeOpacity="0.52" strokeWidth="1.6" />
          <polygon points="160,44 196,112 124,112" fill="none" stroke="#e9d5ff" strokeOpacity="0.4" strokeWidth="1.3" />
          <line x1="160" y1="24" x2="160" y2="44" stroke="#c084fc" strokeOpacity="0.4" strokeWidth="1.2" />
          <line x1="106" y1="56" x2="124" y2="112" stroke="#c084fc" strokeOpacity="0.35" strokeWidth="1.1" />
          <line x1="214" y1="56" x2="196" y2="112" stroke="#c084fc" strokeOpacity="0.35" strokeWidth="1.1" />
          <line x1="106" y1="124" x2="196" y2="112" stroke="#c084fc" strokeOpacity="0.24" strokeWidth="1" />
        </svg>
      );
    case 'sekiro':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <circle cx="160" cy="90" r="46" fill="none" stroke="#f87171" strokeOpacity="0.45" strokeWidth="1.8" />
          <path d="M74 140 Q168 92 246 38" fill="none" stroke="#e2e8f0" strokeOpacity="0.6" strokeWidth="2.2" />
          <path d="M88 144 Q172 100 248 46" fill="none" stroke="#fca5a5" strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="160" cy="90" r="8" fill="none" stroke="#ef4444" strokeOpacity="0.6" strokeWidth="1.5" />
        </svg>
      );
    case 'tsushima':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <circle cx="160" cy="86" r="44" fill="none" stroke="#fbbf24" strokeOpacity="0.4" strokeWidth="1.4" />
          <path d="M96 66 Q160 54 224 66" fill="none" stroke="#f87171" strokeOpacity="0.58" strokeWidth="3" />
          <line x1="108" y1="80" x2="212" y2="80" stroke="#f87171" strokeOpacity="0.48" strokeWidth="2" />
          <line x1="126" y1="64" x2="122" y2="146" stroke="#e2e8f0" strokeOpacity="0.42" strokeWidth="2.2" />
          <line x1="194" y1="64" x2="198" y2="146" stroke="#e2e8f0" strokeOpacity="0.42" strokeWidth="2.2" />
        </svg>
      );
    case 'gt7':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <path d="M84 128 A82 82 0 1 1 236 128" fill="none" stroke="#60a5fa" strokeOpacity="0.48" strokeWidth="2" />
          <path d="M104 122 A60 60 0 1 1 216 122" fill="none" stroke="#a78bfa" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="6 6" />
          <line x1="160" y1="106" x2="206" y2="62" stroke="#f87171" strokeOpacity="0.65" strokeWidth="2.2" />
          <circle cx="160" cy="106" r="7" fill="none" stroke="#bfdbfe" strokeOpacity="0.6" strokeWidth="1.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-50" aria-hidden="true">
          <rect x="96" y="34" width="128" height="112" rx="12" fill="none" stroke="#60a5fa" strokeOpacity="0.35" strokeWidth="1.4" />
          <circle cx="160" cy="90" r="32" fill="none" stroke="#a78bfa" strokeOpacity="0.38" strokeWidth="1.4" />
        </svg>
      );
  }
}

export function GameCoverArt({
  src,
  alt,
  titleEn,
  motif,
  accentFrom,
  accentTo,
  className = '',
  priority = false,
}: GameCoverArtProps) {
  const [imageError, setImageError] = useState(false);

  if (src && !imageError) {
    return (
      <div className={`relative overflow-hidden bg-[#0E1424] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/85 via-[#07090F]/20 to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 25% 20%, ${accentTo}88, transparent 58%), linear-gradient(145deg, ${accentFrom} 0%, #090D18 65%, ${accentTo}55 100%)`,
      }}
      role="img"
      aria-label={alt}
    >
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
        <MotifIllustration motif={motif} />
      </div>
      <div className="relative z-10 px-4 text-center">
        <p
          dir="ltr"
          className="font-mono text-xs sm:text-sm font-semibold tracking-[0.14em] text-white/85 uppercase drop-shadow-sm line-clamp-2"
        >
          {titleEn}
        </p>
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/85 via-transparent to-[#07090F]/25"
        aria-hidden="true"
      />
    </div>
  );
}
