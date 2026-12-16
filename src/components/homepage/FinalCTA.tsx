import { ArrowRight, ArrowUp } from 'lucide-react';
import type { HomepageCopy } from '../../i18n/homepage';

interface FinalCTAProps {
  copy: HomepageCopy['finalCta'];
  onEnter: () => void;
}

export function FinalCTA({ copy, onEnter }: FinalCTAProps) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative bg-[#101B2A] text-white py-24 sm:py-32 overflow-hidden border-t border-white/10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 50% 100%, rgba(126, 185, 181, 0.14), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[900px] mx-auto px-5 sm:px-8 text-center space-y-7">
        <h2
          id="final-cta-heading"
          className="font-serif-editorial text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.015em] text-white [text-wrap:balance]"
        >
          {copy.headline}
        </h2>

        <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
          {copy.supporting}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onEnter}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold rounded-lg bg-[#7EB9B5] text-[#101B2A] hover:bg-[#95C9C5] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{copy.primaryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href="#top"
            className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium rounded-lg border border-white/20 text-white hover:bg-white/5 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-4 h-4 text-[#7EB9B5]" />
            <span>{copy.secondaryCta}</span>
          </a>
        </div>

        <blockquote className="pt-10 border-t border-white/10 max-w-xl mx-auto">
          <p className="font-serif-editorial italic text-base sm:text-lg text-[#9AA8B7] leading-relaxed">
            “{copy.closingStatement}”
          </p>
        </blockquote>
      </div>
    </section>
  );
}
