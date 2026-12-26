import { useEffect, useRef, useState } from 'react';
import type { PreviewArchetype, ProjectItem } from '../data/projects';

const prefetchedUrls = new Set<string>();

/** Warm a screenshot into the browser cache once so switching views feels instant. */
export function prefetchImage(src?: string) {
  if (!src || prefetchedUrls.has(src)) return;
  prefetchedUrls.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}

function ArchetypeGraphic({
  archetype,
  title,
  index,
}: {
  archetype: PreviewArchetype;
  title: string;
  index: string;
}) {
  const initials = title
    .split(/[\s—-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#3a0a15] via-[#4e0f1e] to-[#2c060e] p-4 sm:p-5">
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-35"
        style={{ background: 'radial-gradient(circle, #7b293b 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-wide text-[#e4d3cd]/75">
        <span className="tabular-nums">{index}</span>
        <span className="text-[#f3d36b]/85">{archetype.toUpperCase()}</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-1">
        {archetype === 'portfolio' && (
          <svg viewBox="0 0 220 100" className="h-20 w-full max-w-[205px]" aria-hidden="true">
            <rect x="12" y="8" width="196" height="84" rx="9" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <rect x="24" y="20" width="76" height="8" rx="4" fill="#fff8ed" fillOpacity="0.82" />
            <rect x="24" y="33" width="52" height="5" rx="2.5" fill="#f3d36b" fillOpacity="0.85" />
            <rect x="24" y="48" width="54" height="32" rx="6" fill="#350812" stroke="#81505a" strokeWidth="0.9" />
            <rect x="85" y="48" width="54" height="32" rx="6" fill="#350812" stroke="#f3d36b" strokeOpacity="0.65" />
            <rect x="146" y="48" width="50" height="32" rx="6" fill="#350812" stroke="#81505a" strokeWidth="0.9" />
            <rect x="150" y="20" width="46" height="16" rx="8" fill="#f3d36b" />
          </svg>
        )}
        {archetype === 'game' && (
          <svg viewBox="0 0 220 100" className="h-20 w-full max-w-[205px]" aria-hidden="true">
            <rect x="12" y="8" width="196" height="84" rx="9" fill="#571522" stroke="#81505a" strokeWidth="1" />
            {[46, 86, 126, 166].map((cx, i) => (
              <g key={cx}>
                <rect x={cx - 12} y="20" width="24" height="60" rx="12" fill="#350812" stroke="#e4d3cd" strokeOpacity="0.5" strokeWidth="1.2" />
                <rect
                  x={cx - 9}
                  y={i === 3 ? '52' : '38'}
                  width="18"
                  height={i === 3 ? '24' : '18'}
                  rx="4"
                  fill={i % 2 === 0 ? '#f3d36b' : '#b24b60'}
                  fillOpacity="0.88"
                />
                {i < 3 && (
                  <rect x={cx - 9} y="58" width="18" height="18" rx="4" fill={i === 1 ? '#f3d36b' : '#fff8ed'} fillOpacity="0.72" />
                )}
              </g>
            ))}
          </svg>
        )}
        {archetype === 'health' && (
          <svg viewBox="0 0 220 100" className="h-20 w-full max-w-[205px]" aria-hidden="true">
            <rect x="12" y="8" width="196" height="84" rx="9" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <circle cx="60" cy="50" r="26" fill="none" stroke="#350812" strokeWidth="7" />
            <circle
              cx="60"
              cy="50"
              r="26"
              fill="none"
              stroke="#f3d36b"
              strokeWidth="7"
              strokeDasharray="118 164"
              strokeLinecap="round"
              transform="rotate(-90 60 50)"
            />
            <rect x="102" y="28" width="84" height="8" rx="4" fill="#fff8ed" fillOpacity="0.8" />
            <rect x="102" y="44" width="66" height="6" rx="3" fill="#e4d3cd" fillOpacity="0.5" />
            <rect x="102" y="59" width="84" height="12" rx="6" fill="#f3d36b" fillOpacity="0.22" />
            <rect x="102" y="59" width="58" height="12" rx="6" fill="#f3d36b" />
          </svg>
        )}
        {archetype === 'logistics' && (
          <svg viewBox="0 0 220 100" className="h-20 w-full max-w-[205px]" aria-hidden="true">
            <rect x="12" y="8" width="196" height="84" rx="9" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <path d="M24 32 H196 M24 55 H196 M24 76 H196 M68 16 V84 M124 16 V84 M168 16 V84" stroke="#81505a" strokeOpacity="0.3" strokeWidth="1" />
            <path d="M36 74 C66 74, 76 34, 118 40 C150 44, 154 26, 184 30" fill="none" stroke="#f3d36b" strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
            <circle cx="36" cy="74" r="5.5" fill="#350812" stroke="#fff8ed" strokeWidth="2" />
            <circle cx="118" cy="40" r="4.5" fill="#f3d36b" />
            <circle cx="184" cy="30" r="6.5" fill="#f3d36b" fillOpacity="0.25" stroke="#f3d36b" strokeWidth="2" />
          </svg>
        )}
        {archetype === 'fintech' && (
          <svg viewBox="0 0 220 100" className="h-20 w-full max-w-[205px]" aria-hidden="true">
            <rect x="12" y="8" width="196" height="84" rx="9" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <rect x="24" y="20" width="60" height="7" rx="3.5" fill="#fff8ed" fillOpacity="0.82" />
            <rect x="150" y="20" width="44" height="7" rx="3.5" fill="#f3d36b" fillOpacity="0.85" />
            <path d="M26 74 L58 62 L84 68 L116 44 L148 52 L176 32 L192 38" fill="none" stroke="#f3d36b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M26 74 L58 62 L84 68 L116 44 L148 52 L176 32 L192 38 L192 80 L26 80 Z" fill="#f3d36b" fillOpacity="0.16" />
          </svg>
        )}
        {archetype === 'commerce' && (
          <svg viewBox="0 0 220 100" className="h-20 w-full max-w-[205px]" aria-hidden="true">
            <rect x="12" y="8" width="196" height="84" rx="9" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <rect x="24" y="20" width="50" height="44" rx="6" fill="#350812" stroke="#81505a" />
            <rect x="85" y="20" width="50" height="44" rx="6" fill="#350812" stroke="#f3d36b" strokeOpacity="0.65" />
            <rect x="146" y="20" width="50" height="44" rx="6" fill="#350812" stroke="#81505a" />
            <rect x="24" y="72" width="38" height="6" rx="3" fill="#e4d3cd" fillOpacity="0.45" />
            <rect x="85" y="72" width="44" height="6" rx="3" fill="#f3d36b" fillOpacity="0.85" />
            <rect x="146" y="72" width="36" height="6" rx="3" fill="#e4d3cd" fillOpacity="0.45" />
          </svg>
        )}
        {(archetype === 'ai' || archetype === 'hotel' || archetype === 'social') && (
          <svg viewBox="0 0 220 100" className="h-20 w-full max-w-[205px]" aria-hidden="true">
            <rect x="12" y="8" width="196" height="84" rx="9" fill="#571522" stroke="#81505a" strokeWidth="1" />
            <rect x="24" y="20" width="110" height="20" rx="5" fill="#350812" stroke="#81505a" strokeWidth="0.8" />
            <rect x="34" y="27" width="68" height="6" rx="3" fill="#fff8ed" fillOpacity="0.68" />
            <rect x="84" y="48" width="112" height="32" rx="5" fill="#350812" stroke="#f3d36b" strokeOpacity="0.6" />
            <rect x="94" y="57" width="82" height="5" rx="2.5" fill="#f3d36b" fillOpacity="0.85" />
            <rect x="94" y="67" width="54" height="5" rx="2.5" fill="#e4d3cd" fillOpacity="0.45" />
            <circle cx="38" cy="64" r="10" fill="#f3d36b" fillOpacity="0.2" stroke="#f3d36b" strokeOpacity="0.65" />
            <path d="M38 58 L40 63 L45 64 L40 65 L38 70 L36 65 L31 64 L36 63 Z" fill="#f3d36b" />
          </svg>
        )}
      </div>

      <div className="relative z-10 flex items-end justify-between gap-3">
        <span className="truncate font-display text-base font-semibold text-[#fff8ed]/92 sm:text-lg">
          {title}
        </span>
        <span className="shrink-0 font-mono text-xs text-[#f3d36b]/85">{initials}</span>
      </div>
    </div>
  );
}

interface ProjectArtworkProps {
  project: ProjectItem;
  aspectClass?: string;
  imageSrc?: string;
  imageLabel?: string;
  priority?: boolean;
}

export default function ProjectArtwork({
  project,
  aspectClass = 'aspect-[16/10]',
  imageSrc,
  imageLabel,
  priority = false,
}: ProjectArtworkProps) {
  const resolvedSrc = imageSrc ?? project.screenshots?.[0]?.src ?? project.featuredImage;
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const isLoaded = loadedSrc === resolvedSrc;
  const isFailed = failedSrc === resolvedSrc;

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0 && resolvedSrc) {
      setLoadedSrc(resolvedSrc);
    }
  }, [resolvedSrc]);

  const altText = imageLabel
    ? `${project.title} — ${imageLabel}`
    : `${project.title} homepage preview — ${project.subtitle}`;

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#350812] ${aspectClass} ${
        resolvedSrc && !isLoaded && !isFailed ? 'shimmer-wine' : ''
      }`}
    >
      {resolvedSrc && !isFailed ? (
        <img
          ref={imgRef}
          key={resolvedSrc}
          src={resolvedSrc}
          alt={altText}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoadedSrc(resolvedSrc)}
          onError={() => setFailedSrc(resolvedSrc)}
          className={`h-full w-full object-cover object-top transition-[opacity,transform] duration-200 ease-out group-hover:scale-[1.03] ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <ArchetypeGraphic archetype={project.archetype} title={project.title} index={project.index} />
      )}
    </div>
  );
}
