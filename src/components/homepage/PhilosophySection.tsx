import { useRevealOnScroll } from '../../hooks/useMotionPreferences';
import type { HomepageCopy } from '../../i18n/homepage';

const PHILOSOPHY_IMAGE =
  '/src/assets/images/philosophy_inquiry_plate_1796369865337.jpg';

interface PhilosophySectionProps {
  copy: HomepageCopy['philosophy'];
}

export function PhilosophySection({ copy }: PhilosophySectionProps) {
  const { ref, visible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="bg-[#F3F1EA] text-[#101B2A] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16 lg:space-y-20">
        {/* Editorial Intro Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs tracking-wide text-[#2A5D5A]">
              {copy.eyebrow}
            </p>
            <h2
              id="philosophy-heading"
              className="font-serif-editorial text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#101B2A] [text-wrap:balance]"
            >
              {copy.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#334155] leading-[1.75] max-w-[60ch]">
              {copy.intro}
            </p>
          </div>

          <figure className="lg:col-span-5 space-y-3">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#101B2A]/10 bg-[#E6E2D8]">
              <img
                src={PHILOSOPHY_IMAGE}
                alt="Open notebook, brass compass, and prism refracting natural light"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-[#475569]">
              {copy.imageCaption}
            </figcaption>
          </figure>
        </div>

        {/* 3 Core Philosophical Pillars with clean editorial hairline divisions */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-4"
        >
          {copy.pillars.map((pillar, idx) => (
            <article
              key={pillar.number}
              style={{ transitionDelay: `${idx * 80}ms` }}
              className={`border-t border-[#101B2A]/18 pt-6 space-y-3 transition-all duration-500 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <p className="font-mono text-xs font-medium text-[#2A5D5A]">
                {pillar.number}
              </p>
              <h3 className="font-serif-editorial text-2xl sm:text-[1.75rem] font-medium text-[#101B2A]">
                {pillar.title}
              </h3>
              <p className="text-sm font-medium text-[#182B40]">
                {pillar.summary}
              </p>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.7]">
                {pillar.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
