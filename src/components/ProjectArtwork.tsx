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
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#3a0a15] via-[#4e0f1e] to-[#2c060e] p-5">
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-wide text-[#e4d3cd]/70">
        <span>{index}</span>
        <span className="text-[#f3d36b]/85">{archetype.toUpperCase()}</span>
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

  // Handle already-cached images that finish synchronously before React attaches onLoad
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
        !isLoaded && !isFailed ? 'shimmer-wine' : ''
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
