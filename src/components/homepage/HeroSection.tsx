import { ArrowDown, ArrowRight } from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMotionPreferences';
import type { HomepageCopy } from '../../i18n/homepage';
import { BackgroundVideo } from './BackgroundVideo';
import { VideoOverlay } from './VideoOverlay';

interface HeroSectionProps {
  copy: HomepageCopy['hero'];
  onExplore: () => void;
}

export function HeroSection({ copy, onExplore }: HeroSectionProps) {
  const reduced = usePrefersReducedMotion();

  const animClass = (delayClass: string) =>
    reduced ? '' : `hero-fade-in ${delayClass}`;

  return (
    <section
      id="top"
      aria-label="Socratia Hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-[#101B2A] text-white overflow-hidden"
    >
      <BackgroundVideo />
      <VideoOverlay />

      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 pt-28 pb-16 sm:py-32">
          <div className="max-w-3xl space-y-6 sm:space-y-8">
            <p
              className={`text-sm sm:text-base font-medium tracking-wide text-[#7EB9B5] ${animClass('hero-delay-1')}`}
            >
              {copy.proposition}
            </p>

            <h1
              className={`font-serif-editorial text-[clamp(2.5rem,5.4vw,4.75rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white [text-wrap:balance] ${animClass('hero-delay-2')}`}
            >
              {copy.headline}
            </h1>

            <p
              className={`text-base sm:text-lg text-[#CBD5E1] leading-[1.7] max-w-[58ch] ${animClass('hero-delay-3')}`}
            >
              {copy.description}
            </p>

            <div
              className={`pt-2 flex flex-wrap items-center gap-4 sm:gap-6 ${animClass('hero-delay-4')}`}
            >
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#7EB9B5] text-[#101B2A] hover:bg-[#95C9C5] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#philosophy"
                className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-white/90 hover:text-[#7EB9B5] border-b border-white/25 hover:border-[#7EB9B5] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>{copy.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Scroll Affordance */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 pb-8 flex items-center justify-between text-xs text-[#9AA8B7]">
        <a
          href="#philosophy"
          className="inline-flex items-center gap-2 hover:text-white transition-colors"
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#7EB9B5]" />
          <span>{copy.scrollLabel}</span>
        </a>
      </div>
    </section>
  );
}
