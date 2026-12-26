import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';

interface ShareBarProps {
  title: string;
  text: string;
  url: string;
  heading?: string;
}

export default function ShareBar({ title, text, url, heading = 'Share' }: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(text);
  const encodedFull = encodeURIComponent(`${text}\n${url}`);

  const whatsappHref = `https://wa.me/?text=${encodedFull}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({ title, text, url });
    } catch {
      // User dismissed share sheet; do nothing
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {heading && (
        <span className="mr-1 text-xs font-medium text-[#e4d3cd]/80">{heading}</span>
      )}

      {canNativeShare && (
        <button
          type="button"
          onClick={handleNativeShare}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#f3d36b]/65 bg-[#f3d36b]/12 px-3.5 text-xs font-semibold text-[#f3d36b] transition-[background-color,transform] duration-150 hover:bg-[#f3d36b]/20 active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
        >
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
          Share
        </button>
      )}

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[38px] items-center rounded-full border border-[#81505a]/80 bg-[#470d1a] px-3.5 text-xs font-semibold text-[#fff8ed] transition-[border-color,color,transform] duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
      >
        WhatsApp
      </a>

      <a
        href={xHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[38px] items-center rounded-full border border-[#81505a]/80 bg-[#470d1a] px-3.5 text-xs font-semibold text-[#fff8ed] transition-[border-color,color,transform] duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
      >
        X / Twitter
      </a>

      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[38px] items-center rounded-full border border-[#81505a]/80 bg-[#470d1a] px-3.5 text-xs font-semibold text-[#fff8ed] transition-[border-color,color,transform] duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
      >
        LinkedIn
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#81505a]/80 bg-[#470d1a] px-3.5 text-xs font-semibold text-[#fff8ed] transition-[border-color,color,transform] duration-150 hover:border-[#f3d36b] hover:text-[#f3d36b] active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#f3d36b]" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy Link
          </>
        )}
      </button>
    </div>
  );
}
