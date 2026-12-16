import { ArrowUpRight, BookOpen, Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { HomepageCopy } from '../../i18n/homepage';

interface NotebookRepositorySectionProps {
  copy: HomepageCopy['repository'];
}

export function NotebookRepositorySection({ copy }: NotebookRepositorySectionProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(copy.notebookUrl);
      }
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  return (
    <section
      id="notebook-library"
      aria-labelledby="notebook-library-heading"
      className="bg-[#F3F1EA] text-[#101B2A] py-20 sm:py-28 lg:py-32 border-t border-[#101B2A]/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Column: Narrative & Integrated External Link CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-wide text-[#2A5D5A]">
              {copy.eyebrow}
            </p>
            <h2
              id="notebook-library-heading"
              className="font-serif-editorial text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#101B2A] [text-wrap:balance]"
            >
              {copy.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#334155] leading-[1.75] max-w-[58ch]">
              {copy.description}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href={copy.notebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#101B2A] text-white hover:bg-[#182B40] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2A5D5A]"
            >
              <span>{copy.openCta}</span>
              <ArrowUpRight className="w-4 h-4 text-[#7EB9B5]" />
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium rounded-lg border border-[#101B2A]/20 text-[#101B2A] hover:bg-[#101B2A]/5 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2A5D5A]"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[#2A5D5A]" />
              ) : (
                <Copy className="w-4 h-4 text-[#2A5D5A]" />
              )}
              <span>{copied ? copy.copiedCta : copy.copyCta}</span>
            </button>
          </div>

          <div className="pt-4 border-t border-[#101B2A]/12 space-y-1.5">
            <p className="font-mono text-xs text-[#2A5D5A]">
              {copy.directLinkLabel}
            </p>
            <a
              href={copy.notebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] text-[#182B40] hover:text-[#2A5D5A] underline underline-offset-4 break-all transition-colors duration-150"
            >
              <span>{copy.notebookUrl}</span>
            </a>
          </div>
        </div>

        {/* Right Architectural Reference Plate */}
        <div className="lg:col-span-6 rounded-2xl border border-[#101B2A]/12 bg-[#EAE6DC]/75 p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#101B2A]/12">
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#2A5D5A]">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>{copy.platformLabel}</span>
            </div>
            <a
              href={copy.notebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.openCta}
              className="text-xs font-medium text-[#101B2A] hover:text-[#2A5D5A] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
            >
              <span>NotebookLM</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[#101B2A]/12">
            {copy.highlights.map((item) => (
              <div
                key={item.number}
                className="py-5 first:pt-1 last:pb-1 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#2A5D5A] tabular-nums shrink-0">
                    {item.number}
                  </span>
                  <h3 className="font-serif-editorial text-lg font-medium text-[#101B2A]">
                    {item.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-sm text-[#475569] leading-[1.65]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
