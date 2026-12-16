import type { HomepageCopy } from '../../i18n/homepage';

interface AISectionProps {
  copy: HomepageCopy['roleOfAi'];
}

export function AISection({ copy }: AISectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="role-of-ai-heading"
      className="bg-[#182B40] text-white py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="font-mono text-xs tracking-wide text-[#7EB9B5]">
            {copy.eyebrow}
          </p>
          <h2
            id="role-of-ai-heading"
            className="font-serif-editorial text-[clamp(2rem,3.8vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.015em] text-white [text-wrap:balance]"
          >
            {copy.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#CBD5E1] leading-[1.7] max-w-[62ch]">
            {copy.intro}
          </p>
        </div>

        {/* Structured Human-Centered Comparison */}
        <div className="rounded-2xl border border-white/12 bg-[#101B2A]/60 overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-6 px-6 py-4 border-b border-white/10 text-xs font-medium text-[#9AA8B7]">
            <div className="col-span-4">Learning Dimension</div>
            <div className="col-span-4">{copy.leftHeader}</div>
            <div className="col-span-4 text-[#7EB9B5]">{copy.rightHeader}</div>
          </div>

          <div className="divide-y divide-white/10">
            {copy.items.map((item) => (
              <div
                key={item.pillar}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-6 py-5 items-start"
              >
                <div className="md:col-span-4 font-serif-editorial text-lg font-medium text-white">
                  {item.pillar}
                </div>
                <div className="md:col-span-4 text-sm text-[#9AA8B7] leading-relaxed">
                  <span className="md:hidden block font-mono text-[11px] text-[#9AA8B7]/75 mb-1">
                    {copy.leftHeader}
                  </span>
                  {item.passiveWay}
                </div>
                <div className="md:col-span-4 text-sm text-[#F3F1EA] leading-relaxed">
                  <span className="md:hidden block font-mono text-[11px] text-[#7EB9B5] mb-1">
                    {copy.rightHeader}
                  </span>
                  {item.socraticWay}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
