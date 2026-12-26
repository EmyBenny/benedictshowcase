import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import ProjectArtwork, { prefetchImage } from './ProjectArtwork';
import ShareBar from './ShareBar';

interface ProjectSheetProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentPosition: number;
  totalCount: number;
}

export default function ProjectSheet({
  project,
  onClose,
  onPrev,
  onNext,
  currentPosition,
  totalCount,
}: ProjectSheetProps) {
  const [copied, setCopied] = useState(false);
  const [activeShot, setActiveShot] = useState(0);

  useEffect(() => {
    setCopied(false);
    setActiveShot(0);
    // Warm both screenshots of the active project for zero-delay tab toggles
    project?.screenshots.forEach((shot) => prefetchImage(shot.src));
  }, [project?.id, project?.screenshots]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(project.liveUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-[#190308]/80 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-sheet-title"
      onClick={onClose}
    >
      <div
        className="animate-sheet-in relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-[#81505a] bg-[#3b0914] text-[#fff8ed] shadow-2xl shadow-black/60 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="flex shrink-0 items-center justify-center pt-3 pb-1 sm:hidden" aria-hidden="true">
          <div className="h-1.5 w-10 rounded-full bg-[#81505a]/70" />
        </div>

        {/* Sticky top controls inside modal */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#6e3a45]/70 px-5 py-3.5 sm:px-7">
          <div className="flex min-w-0 items-center gap-2 text-xs font-mono text-[#e4d3cd]">
            <span className="tabular-nums text-[#f3d36b]">{project.index}</span>
            <span aria-hidden="true" className="text-[#81505a]">·</span>
            <span className="truncate">{project.category}</span>
            <span aria-hidden="true" className="text-[#81505a]">·</span>
            <span className="whitespace-nowrap tabular-nums">{project.deployedDate}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#81505a]/70 bg-[#470d1a] text-[#fff8ed] transition-colors duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          <div className="border-b border-[#6e3a45]/60 bg-[#300711]">
            <ProjectArtwork
              project={project}
              aspectClass="aspect-[16/10]"
              imageSrc={project.screenshots[activeShot]?.src}
              imageLabel={project.screenshots[activeShot]?.label}
              priority
            />
            {project.screenshots.length > 1 && (
              <div
                className="flex items-center justify-between gap-3 border-t border-[#6e3a45]/60 px-5 py-2.5 sm:px-7"
                role="tablist"
                aria-label="Project screenshot views"
              >
                <div className="flex items-center gap-2">
                  {project.screenshots.map((shot, idx) => {
                    const isSelected = activeShot === idx;
                    return (
                      <button
                        key={shot.src}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveShot(idx)}
                        className={`min-h-[34px] rounded-full px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b] ${
                          isSelected
                            ? 'bg-[#f3d36b] text-[#350812]'
                            : 'border border-[#81505a]/70 text-[#e4d3cd] hover:border-[#f3d36b] hover:text-[#f3d36b]'
                        }`}
                      >
                        {shot.label}
                      </button>
                    );
                  })}
                </div>
                <span className="hidden font-mono text-[11px] text-[#e4d3cd]/70 sm:inline">
                  Live capture
                </span>
              </div>
            )}
          </div>

          <div className="space-y-6 px-5 py-6 sm:px-7 sm:py-7">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#f3d36b]">{project.scope}</p>
              <h2
                id="project-sheet-title"
                className="font-display text-2xl font-semibold tracking-tight text-[#fff8ed] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {project.title}
              </h2>
              <p className="text-sm font-medium text-[#e4d3cd]/90">{project.subtitle}</p>
            </div>

            <p className="max-w-[65ch] text-[15px] leading-relaxed text-[#e4d3cd]">
              {project.description}
            </p>

            <div className="border-t border-[#6e3a45]/70 pt-5">
              <h3 className="font-display text-base font-semibold text-[#fff8ed]">Key Highlights</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#e4d3cd]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f3d36b]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#6e3a45]/70 pt-5">
              <h3 className="font-display text-base font-semibold text-[#fff8ed]">Stack &amp; Delivery</h3>
              <p className="mt-2 text-sm text-[#e4d3cd]">
                {project.stack.join(' · ')}
              </p>
            </div>

            <div className="border-t border-[#6e3a45]/70 pt-5">
              <ShareBar
                heading="Share this project:"
                title={`${project.title} — Benedict Uzor`}
                text={`Check out ${project.title} (${project.subtitle}), built by Benedict Uzor. Explore more live projects at benedict.click`}
                url={`https://benedict.click/#project=${project.id}`}
              />
            </div>
          </div>
        </div>

        {/* Sticky bottom action bar */}
        <div className="pb-safe shrink-0 border-t border-[#6e3a45]/80 bg-[#300711] px-5 py-4 sm:px-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#81505a] px-4 text-xs font-medium text-[#fff8ed] transition-colors duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Prev
              </button>
              <span className="px-1 font-mono text-xs tabular-nums text-[#e4d3cd]/80">
                {String(currentPosition).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#81505a] px-4 text-xs font-medium text-[#fff8ed] transition-colors duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
              >
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#81505a] px-4 text-xs font-semibold text-[#fff8ed] transition-colors duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] sm:flex-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#f3d36b]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy URL
                  </>
                )}
              </button>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#f3d36b] px-5 text-xs font-bold text-[#350812] transition-colors duration-150 hover:bg-[#f7de89] sm:flex-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fff8ed]"
              >
                {project.linkType === 'github' ? 'View on GitHub' : 'Visit Live Site'}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
