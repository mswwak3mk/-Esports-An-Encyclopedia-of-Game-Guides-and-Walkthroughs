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
    case 'fortnite':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full opacity-55" aria-hidden="true">
          <polygon points="160,18 250,70 250,140 160,164 70,140 70,70" fill="none" stroke="#60a5fa" strokeOpacity="0.35" strokeWidth="1.4" />
          <circle cx="160" cy="92" r="46" fill="none" stroke="#a78bfa" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="6 6" />
          <path d="M100 132 L152 68 L184 102 L224 52" fill="none" stroke="#93c5fd" strokeOpacity="0.45" strokeWidth="1.8" />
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
