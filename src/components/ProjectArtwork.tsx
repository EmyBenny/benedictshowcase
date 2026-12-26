import { useState } from 'react';
import type { PreviewArchetype, ProjectItem } from '../data/projects';

function ArchetypeGraphic({ archetype, title, index }: { archetype: PreviewArchetype; title: string; index: string }) {
  const initials = title
    .split(/[\s—-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#3a0a15] via-[#4e0f1e] to-[#2c060e] p-5">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-35"
        style={{ background: 'radial-gradient(circle, #7b293b 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wide text-[#e4d3cd]/70">
        <span>{index}</span>
        <span className="text-[#f3d36b]/85">{archetype.toUpperCase()}</span>
      </div>

      {/* Bespoke minimalist UI wireframe motif per project category */}
      <div className="relative z-10 my-auto flex items-center justify-center py-2">
        {archetype === 'hotel' && (
          <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[210px]" aria-hidden="true">
            <rect x="14" y="12" width="192" height="86" rx="10" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <rect x="26" y="24" width="84" height="50" rx="6" fill="#350812" stroke="#f3d36b" strokeOpacity="0.45" />
            <path d="M26 62 L52 44 L76 58 L95 48 L110 62 L110 74 L26 74 Z" fill="#f3d36b" fillOpacity="0.2" />
            <circle cx="90" cy="37" r="5" fill="#f3d36b" fillOpacity="0.7" />
            <rect x="122" y="26" width="68" height="7" rx="3.5" fill="#fff8ed" fillOpacity="0.75" />
            <rect x="122" y="40" width="48" height="5" rx="2.5" fill="#e4d3cd" fillOpacity="0.45" />
            <rect x="122" y="54" width="70" height="20" rx="5" fill="#f3d36b" />
            <rect x="136" y="61" width="42" height="6" rx="3" fill="#350812" />
            <rect x="26" y="83" width="44" height="5" rx="2.5" fill="#e4d3cd" fillOpacity="0.3" />
            <rect x="78" y="83" width="44" height="5" rx="2.5" fill="#e4d3cd" fillOpacity="0.3" />
            <rect x="130" y="83" width="62" height="5" rx="2.5" fill="#f3d36b" fillOpacity="0.35" />
          </svg>
        )}
        {archetype === 'ai' && (
          <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[210px]" aria-hidden="true">
            <rect x="14" y="10" width="192" height="90" rx="10" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <rect x="26" y="22" width="110" height="22" rx="6" fill="#350812" stroke="#81505a" strokeWidth="0.8" />
            <rect x="34" y="30" width="68" height="6" rx="3" fill="#fff8ed" fillOpacity="0.65" />
            <rect x="84" y="52" width="110" height="36" rx="6" fill="#350812" stroke="#f3d36b" strokeOpacity="0.55" />
            <rect x="94" y="62" width="82" height="5" rx="2.5" fill="#f3d36b" fillOpacity="0.85" />
            <rect x="94" y="72" width="56" height="5" rx="2.5" fill="#e4d3cd" fillOpacity="0.45" />
            <circle cx="38" cy="70" r="11" fill="#f3d36b" fillOpacity="0.2" stroke="#f3d36b" strokeOpacity="0.6" />
            <path d="M38 64 L40 69 L45 70 L40 71 L38 76 L36 71 L31 70 L36 69 Z" fill="#f3d36b" />
          </svg>
        )}
        {archetype === 'fintech' && (
          <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[210px]" aria-hidden="true">
            <rect x="14" y="10" width="192" height="90" rx="10" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <rect x="26" y="22" width="62" height="8" rx="4" fill="#fff8ed" fillOpacity="0.8" />
            <rect x="150" y="22" width="44" height="8" rx="4" fill="#f3d36b" fillOpacity="0.8" />
            <path
              d="M28 80 L58 68 L84 74 L116 48 L146 56 L176 36 L192 42"
              fill="none"
              stroke="#f3d36b"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M28 80 L58 68 L84 74 L116 48 L146 56 L176 36 L192 42 L192 88 L28 88 Z"
              fill="#f3d36b"
              fillOpacity="0.14"
            />
            <circle cx="176" cy="36" r="4" fill="#fff8ed" stroke="#f3d36b" strokeWidth="2" />
            <line x1="28" y1="88" x2="192" y2="88" stroke="#81505a" strokeWidth="1" />
          </svg>
        )}
        {archetype === 'logistics' && (
          <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[210px]" aria-hidden="true">
            <rect x="14" y="10" width="192" height="90" rx="10" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <path
              d="M26 35 H194 M26 60 H194 M26 82 H194 M68 18 V92 M122 18 V92 M166 18 V92"
              stroke="#81505a"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <path
              d="M38 78 C68 78, 76 38, 118 44 C150 48, 152 28, 182 32"
              fill="none"
              stroke="#f3d36b"
              strokeWidth="2.5"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
            <circle cx="38" cy="78" r="6" fill="#350812" stroke="#fff8ed" strokeWidth="2" />
            <circle cx="118" cy="44" r="5" fill="#f3d36b" />
            <circle cx="182" cy="32" r="7" fill="#f3d36b" fillOpacity="0.25" stroke="#f3d36b" strokeWidth="2" />
            <circle cx="182" cy="32" r="2.5" fill="#fff8ed" />
          </svg>
        )}
        {archetype === 'commerce' && (
          <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[210px]" aria-hidden="true">
            <rect x="14" y="10" width="192" height="90" rx="10" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <rect x="26" y="22" width="50" height="50" rx="7" fill="#350812" stroke="#81505a" />
            <rect x="85" y="22" width="50" height="50" rx="7" fill="#350812" stroke="#f3d36b" strokeOpacity="0.6" />
            <rect x="144" y="22" width="50" height="50" rx="7" fill="#350812" stroke="#81505a" />
            <rect x="34" y="34" width="34" height="24" rx="4" fill="#e4d3cd" fillOpacity="0.18" />
            <rect x="93" y="34" width="34" height="24" rx="4" fill="#f3d36b" fillOpacity="0.3" />
            <rect x="152" y="34" width="34" height="24" rx="4" fill="#e4d3cd" fillOpacity="0.18" />
            <rect x="26" y="80" width="38" height="6" rx="3" fill="#e4d3cd" fillOpacity="0.4" />
            <rect x="85" y="80" width="44" height="6" rx="3" fill="#f3d36b" fillOpacity="0.85" />
            <rect x="144" y="80" width="34" height="6" rx="3" fill="#e4d3cd" fillOpacity="0.4" />
          </svg>
        )}
        {archetype === 'social' && (
          <svg viewBox="0 0 220 110" className="h-24 w-full max-w-[210px]" aria-hidden="true">
            <rect
              x="64"
              y="18"
              width="76"
              height="80"
              rx="10"
              transform="rotate(-8 102 58)"
              fill="#350812"
              stroke="#81505a"
            />
            <rect
              x="80"
              y="14"
              width="76"
              height="82"
              rx="10"
              transform="rotate(5 118 55)"
              fill="#631928"
              stroke="#f3d36b"
              strokeOpacity="0.65"
            />
            <circle cx="118" cy="46" r="14" fill="#350812" stroke="#f3d36b" strokeOpacity="0.55" />
            <path
              d="M118 51 C118 51 110 46.2 110 41.8 C110 39.2 112.2 37.5 114.6 37.5 C116.1 37.5 117.4 38.3 118 39.5 C118.6 38.3 119.9 37.5 121.4 37.5 C123.8 37.5 126 39.2 126 41.8 C126 46.2 118 51 118 51 Z"
              fill="#f3d36b"
            />
            <rect x="97" y="68" width="44" height="6" rx="3" fill="#fff8ed" fillOpacity="0.75" />
            <rect x="104" y="79" width="30" height="4.5" rx="2.25" fill="#e4d3cd" fillOpacity="0.45" />
          </svg>
        )}
      </div>

      <div className="relative z-10 flex items-end justify-between gap-3">
        <span className="truncate font-display text-lg font-semibold text-[#fff8ed]/90">{title}</span>
        <span className="shrink-0 font-mono text-xs text-[#f3d36b]/80">{initials}</span>
      </div>
    </div>
  );
}

interface ProjectArtworkProps {
  project: ProjectItem;
  aspectClass?: string;
  imageSrc?: string;
  imageLabel?: string;
}

export default function ProjectArtwork({
  project,
  aspectClass = 'aspect-[16/10]',
  imageSrc,
  imageLabel,
}: ProjectArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const resolvedSrc = imageSrc ?? project.screenshots?.[0]?.src ?? project.featuredImage;
  const altText = imageLabel
    ? `${project.title} — ${imageLabel}`
    : `${project.title} homepage preview — ${project.subtitle}`;

  return (
    <div className={`relative w-full overflow-hidden bg-[#350812] ${aspectClass}`}>
      {resolvedSrc && !imgFailed ? (
        <img
          key={resolvedSrc}
          src={resolvedSrc}
          alt={altText}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <ArchetypeGraphic archetype={project.archetype} title={project.title} index={project.index} />
      )}
    </div>
  );
}
