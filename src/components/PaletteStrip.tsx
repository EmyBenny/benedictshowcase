import { useState } from 'react';
import { Check } from 'lucide-react';
import { EXTRACTED_PALETTE } from '../data/projects';

export default function PaletteStrip() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(null);
    }
  };

  return (
    <section
      aria-label="Color palette extracted from benedict.click"
      className="border-b border-[#6e3a45]/80 bg-[#470d1a]"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#f3d36b]">
              Palette · benedict.click
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-[#fff8ed] sm:text-2xl">
              Signature Wine &amp; Antique Gold System
            </h2>
          </div>
          <p className="text-xs text-[#e4d3cd]/85">
            Tap any swatch to copy its hex value
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {EXTRACTED_PALETTE.map((swatch) => {
            const isCopied = copiedHex === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopy(swatch.hex)}
                aria-label={`Copy ${swatch.name} hex code ${swatch.hex}`}
                className="group flex min-h-[84px] flex-col justify-between rounded-xl border border-[#81505a]/70 p-3 text-left transition-transform duration-150 ease-out active:scale-[0.98] hover:border-[#f3d36b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d36b]"
                style={{ backgroundColor: swatch.hex }}
              >
                <div
                  className={`flex items-center justify-between gap-2 font-mono text-[11px] font-medium ${
                    swatch.textDark ? 'text-[#350812]' : 'text-[#fff8ed]'
                  }`}
                >
                  <span className="tabular-nums">{isCopied ? 'Copied' : swatch.hex}</span>
                  {isCopied && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                </div>
                <div>
                  <div
                    className={`text-xs font-semibold leading-tight ${
                      swatch.textDark ? 'text-[#350812]' : 'text-[#fff8ed]'
                    }`}
                  >
                    {swatch.name}
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] leading-tight ${
                      swatch.textDark ? 'text-[#350812]/75' : 'text-[#e4d3cd]/80'
                    }`}
                  >
                    {swatch.role}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
