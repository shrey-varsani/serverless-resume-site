import { EXPERIENCE } from '../data/resume';

export function ExperienceSection({ activeSkill }) {
  return (
    <section id="experience" className="flex flex-col gap-5 lg:gap-6">
      <div className="flex flex-col gap-1 border-b border-outline-variant pb-3 lg:pb-4">
        <span className="font-label text-[11px] lg:text-[12px] font-medium text-primary uppercase tracking-[0.04em]">
          Career Ledger
        </span>
        <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] font-semibold text-on-surface">
          Experience
        </h2>
      </div>

      <div className="border border-outline-variant rounded-sm bg-surface-container-lowest divide-y divide-outline-variant">
        {EXPERIENCE.map((item, idx) => {
          const matchesSkill = activeSkill
            ? item.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase())
            : false;
          const isDimmed = activeSkill !== null && !matchesSkill;

          return (
            <article
              key={item.id}
              className={`p-4 sm:p-5 lg:p-6 transition-opacity duration-120 ${
                isDimmed ? 'opacity-50' : 'opacity-100'
              } ${matchesSkill ? 'bg-surface-variant/25' : ''}`}
            >
              {/* Desktop 12-col split layout matching reference */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8">
                <div className="lg:col-span-4 flex flex-col gap-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 lg:flex-col lg:items-start lg:gap-1">
                    <span
                      className={`font-label text-[11px] lg:text-[12px] font-medium uppercase tracking-[0.03em] tabular-nums lg:order-1 order-2 ${
                        idx === 0 ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      {item.period}
                    </span>
                    <div className="flex flex-col lg:order-2 order-1">
                      <span className="font-body text-[15px] lg:text-[16px] font-semibold text-on-surface">
                        {item.company}
                      </span>
                      <span className="font-body text-[13px] text-on-surface-variant">
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-2">
                  <h3 className="font-headline text-[17px] lg:text-[18px] leading-[24px] font-semibold text-on-surface">
                    {item.role}
                  </h3>
                  <ul className="flex flex-col gap-1.5 list-disc pl-4 text-on-surface-variant font-body text-[14px] leading-[22px] lg:text-[15px] lg:leading-[24px]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  {matchesSkill && activeSkill && (
                    <span className="pt-1 font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
                      Uses {activeSkill}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
