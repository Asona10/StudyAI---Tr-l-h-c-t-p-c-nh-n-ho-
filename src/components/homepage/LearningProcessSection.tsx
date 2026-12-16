import { useState } from 'react';
import type { HomepageCopy } from '../../i18n/homepage';

interface LearningProcessSectionProps {
  copy: HomepageCopy['process'];
}

export function LearningProcessSection({ copy }: LearningProcessSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = copy.steps[activeIndex] || copy.steps[0];

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="bg-[#101B2A] text-white py-20 sm:py-28 lg:py-32 border-t border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="max-w-2xl space-y-4">
          <p className="font-mono text-xs tracking-wide text-[#7EB9B5]">
            {copy.eyebrow}
          </p>
          <h2
            id="process-heading"
            className="font-serif-editorial text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.015em] text-white [text-wrap:balance]"
          >
            {copy.headline}
          </h2>
          <p className="text-base sm:text-lg text-[#9AA8B7] leading-[1.7]">
            {copy.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive 4-Step Connected Sequence */}
          <div className="lg:col-span-6 space-y-2" role="tablist" aria-label={copy.headline}>
            {copy.steps.map((step, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors duration-150 cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-[#182B40] border-[#7EB9B5]/60 text-white'
                      : 'bg-transparent border-white/10 text-[#9AA8B7] hover:bg-[#182B40]/50 hover:text-white'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold pt-1 shrink-0 ${
                      isSelected ? 'text-[#7EB9B5]' : 'text-[#9AA8B7]/70'
                    }`}
                  >
                    {step.number}
                  </span>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-serif-editorial text-xl font-medium text-white">
                        {step.title}
                      </span>
                      <span className="text-xs text-[#9AA8B7]">
                        {step.subtitle}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#CBD5E1]/90">
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Conceptual Dialogue Preview Panel */}
          <div className="lg:col-span-6 rounded-2xl border border-white/12 bg-[#182B40] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs text-[#7EB9B5]">
                  Stage {currentStep.number} · {currentStep.title}
                </p>
                <p className="text-sm font-medium text-white mt-0.5">
                  {currentStep.subtitle}
                </p>
              </div>
              {/* Subtle geometric 4-node progression indicator */}
              <svg
                width="84"
                height="16"
                viewBox="0 0 84 16"
                aria-hidden="true"
                className="shrink-0"
              >
                <line
                  x1="8"
                  y1="8"
                  x2="76"
                  y2="8"
                  stroke="rgba(154,168,183,0.35)"
                  strokeWidth="1.5"
                />
                {copy.steps.map((_, dotIdx) => (
                  <circle
                    key={dotIdx}
                    cx={8 + dotIdx * 22.6}
                    cy="8"
                    r={dotIdx === activeIndex ? 4.5 : 3}
                    fill={dotIdx === activeIndex ? '#7EB9B5' : '#2C425B'}
                  />
                ))}
              </svg>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-[#101B2A]/80 border border-white/10 p-4 space-y-1.5">
                <p className="font-mono text-[11px] text-[#9AA8B7]">
                  Learner Inquiry
                </p>
                <p className="text-sm sm:text-[15px] text-white leading-relaxed">
                  “{currentStep.sampleQuestion}”
                </p>
              </div>

              <div className="rounded-xl bg-[#7EB9B5]/10 border border-[#7EB9B5]/30 p-4 space-y-1.5">
                <p className="font-mono text-[11px] text-[#7EB9B5]">
                  Guided Response
                </p>
                <p className="text-sm sm:text-[15px] text-[#F3F1EA] leading-relaxed">
                  {currentStep.sampleGuidance}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#9AA8B7] pt-1">{copy.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
