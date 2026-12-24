import { Award, BadgeCheck, GraduationCap, X } from 'lucide-react';
import { CREDENTIALS, STACK_CATEGORIES } from '../data/resume';

export function StackCredentialsSection({ activeSkill, onToggleSkill, onClearSkill }) {
  return (
    <section
      id="stack"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch"
    >
      {/* Technical Stack */}
      <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-sm p-5 lg:p-6 flex flex-col gap-4 lg:gap-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[11px] lg:text-[12px] font-medium text-primary uppercase tracking-[0.04em]">
              Technical Stack
            </span>
            <h2 className="font-headline text-[20px] leading-[26px] lg:text-[24px] lg:leading-[30px] tracking-[-0.015em] font-semibold text-on-surface">
              Core Cloud &amp; Runtimes
            </h2>
          </div>

          {activeSkill && (
            <button
              type="button"
              onClick={onClearSkill}
              className="no-print inline-flex items-center gap-1 px-2 py-1 bg-surface-container-low border border-outline-variant rounded-xs font-label text-[11px] font-medium text-on-surface hover:bg-surface-container transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span>Clear: {activeSkill}</span>
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {STACK_CATEGORIES.map((category) => (
            <div key={category.label} className="flex flex-col gap-2">
              <span className="font-label text-[11px] lg:text-[12px] font-medium text-on-surface-variant uppercase tracking-[0.04em]">
                {category.label}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {category.items.map((item) => {
                  const isActive = activeSkill === item;
                  const baseStyle =
                    category.tone === 'primary'
                      ? isActive
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-variant text-primary border-transparent hover:border-primary'
                      : isActive
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-on-surface border-outline-variant hover:border-primary hover:text-primary';

                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onToggleSkill(item)}
                      className={`px-2.5 py-1.5 border rounded-xs font-label text-[12px] font-medium transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${baseStyle}`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <p className="no-print font-body text-[12px] text-on-surface-variant pt-1">
          Select any technology above to highlight matching architecture systems and roles.
        </p>
      </div>

      {/* Credentials */}
      <div className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-sm p-5 lg:p-6 flex flex-col gap-4 lg:gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[11px] lg:text-[12px] font-medium text-secondary uppercase tracking-[0.04em]">
            Credentials
          </span>
          <h2 className="font-headline text-[20px] leading-[26px] lg:text-[24px] lg:leading-[30px] tracking-[-0.015em] font-semibold text-on-surface">
            Certifications &amp; Education
          </h2>
        </div>

        <ul className="flex flex-col gap-4">
          {CREDENTIALS.map((cred) => {
            const IconComponent =
              cred.icon === 'verified' ? BadgeCheck : cred.icon === 'award' ? Award : GraduationCap;
            const iconColor = cred.icon === 'school' ? 'text-on-surface-variant' : 'text-primary';

            return (
              <li key={cred.id} className="flex items-start gap-2.5">
                <IconComponent
                  className={`w-[18px] h-[18px] shrink-0 mt-0.5 ${iconColor}`}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-body text-[15px] lg:text-[16px] leading-[22px] font-semibold text-on-surface">
                    {cred.title}
                  </span>
                  <span className="font-label text-[12px] text-on-surface-variant tabular-nums">
                    {cred.subtitle}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
