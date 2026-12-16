import type { HomepageCopy } from '../../i18n/homepage';

interface MethodologySectionProps {
  copy: HomepageCopy['methodology'];
}

export function MethodologySection({ copy }: MethodologySectionProps) {
  return (
    <section
      id="methodology"
      aria-labelledby="methodology-heading"
      className="bg-[#F3F1EA] text-[#101B2A] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
          <p className="font-mono text-xs tracking-wide text-[#2A5D5A]">
            {copy.eyebrow}
          </p>
          <h2
            id="methodology-heading"
            className="font-serif-editorial text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#101B2A] [text-wrap:balance]"
          >
            {copy.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#334155] leading-[1.75]">
            {copy.intro}
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#101B2A]/12 border-t border-b border-[#101B2A]/12">
          {copy.principles.map((item) => (
            <div
              key={item.number}
              className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
            >
              <div className="sm:col-span-5 flex items-baseline gap-3">
                <span className="font-mono text-xs text-[#2A5D5A] shrink-0">
                  {item.number}
                </span>
                <h3 className="font-serif-editorial text-xl font-medium text-[#101B2A]">
                  {item.name}
                </h3>
              </div>
              <p className="sm:col-span-7 text-sm sm:text-[15px] text-[#475569] leading-[1.7]">
                {item.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
