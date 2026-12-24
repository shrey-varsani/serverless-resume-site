import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BENCHMARKS, CASE_STUDIES } from '../data/resume';

export function ArchitectureSection({ activeTab, onTabChange, onSelectStudy, activeSkill }) {
  const archTabRef = useRef(null);
  const benchTabRef = useRef(null);

  const handleTabKeyDown = (e, current) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = current === 'architecture' ? 'benchmarks' : 'architecture';
      onTabChange(next);
      if (next === 'architecture') archTabRef.current?.focus();
      else benchTabRef.current?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      onTabChange('architecture');
      archTabRef.current?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      onTabChange('benchmarks');
      benchTabRef.current?.focus();
    }
  };

  return (
    <section id="architecture" className="flex flex-col gap-5 lg:gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant pb-3 lg:pb-4">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[11px] lg:text-[12px] font-medium text-primary uppercase tracking-[0.04em]">
            Selected Systems
          </span>
          <h2 className="font-headline text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] font-semibold text-on-surface text-balance">
            Featured Cloud &amp; Backend Systems
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Case study view mode"
          className="flex items-center gap-5 lg:gap-6 no-print"
        >
          <button
            ref={archTabRef}
            role="tab"
            id="tab-arch"
            type="button"
            aria-selected={activeTab === 'architecture'}
            aria-controls="panel-arch"
            tabIndex={activeTab === 'architecture' ? 0 : -1}
            onClick={() => onTabChange('architecture')}
            onKeyDown={(e) => handleTabKeyDown(e, 'architecture')}
            className={`pb-1.5 border-b-2 font-body text-[14px] font-semibold transition-colors duration-120 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
              activeTab === 'architecture'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Architecture
          </button>
          <button
            ref={benchTabRef}
            role="tab"
            id="tab-bench"
            type="button"
            aria-selected={activeTab === 'benchmarks'}
            aria-controls="panel-bench"
            tabIndex={activeTab === 'benchmarks' ? 0 : -1}
            onClick={() => onTabChange('benchmarks')}
            onKeyDown={(e) => handleTabKeyDown(e, 'benchmarks')}
            className={`pb-1.5 border-b-2 font-body text-[14px] font-semibold transition-colors duration-120 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
              activeTab === 'benchmarks'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Benchmarks
          </button>
        </div>
      </div>

      {activeTab === 'architecture' ? (
        <div
          id="panel-arch"
          role="tabpanel"
          aria-labelledby="tab-arch"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch"
        >
          {CASE_STUDIES.map((study) => {
            const isHighlighted = activeSkill
              ? study.tags.some((t) => t.toLowerCase() === activeSkill.toLowerCase())
              : false;
            const isDimmed = activeSkill !== null && !isHighlighted;

            return (
              <article
                key={study.id}
                className={`group h-full bg-surface-container-lowest border rounded-sm p-5 lg:p-6 flex flex-col justify-between gap-4 transition-all duration-120 ${
                  isHighlighted
                    ? 'border-primary ring-1 ring-primary'
                    : isDimmed
                      ? 'border-outline-variant opacity-55'
                      : 'border-outline-variant hover:border-outline'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <header className="flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-label text-[11px] lg:text-[12px] font-medium text-primary uppercase tracking-[0.04em]">
                        {study.kicker}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectStudy(study)}
                        aria-label={`Inspect ${study.title} architecture`}
                        className="no-print inline-flex items-center gap-1 font-label text-[11px] font-medium text-on-surface-variant group-hover:text-primary transition-colors duration-120 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs cursor-pointer"
                      >
                        <span className="hidden sm:inline">Diagram</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <h3 className="font-headline text-[20px] leading-[26px] lg:text-[24px] lg:leading-[30px] tracking-[-0.015em] font-semibold text-on-surface">
                      <button
                        type="button"
                        onClick={() => onSelectStudy(study)}
                        className="text-left hover:text-primary transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs cursor-pointer"
                      >
                        {study.title}
                      </button>
                    </h3>
                  </header>

                  <p className="font-body text-[14px] leading-[22px] lg:text-[15px] lg:leading-[24px] text-on-surface-variant text-pretty">
                    {study.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-[11px] lg:text-[12px] text-on-surface-variant pt-0.5">
                    {study.tags.slice(0, 3).map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-outline">
                            ·
                          </span>
                        )}
                        <span className={activeSkill === tag ? 'text-primary font-semibold' : ''}>
                          {tag}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>

                <footer className="pt-3.5 lg:pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
                  <span
                    className={`font-label text-[12px] font-medium tabular-nums ${
                      study.outcomeTone === 'secondary' ? 'text-secondary' : 'text-primary'
                    }`}
                  >
                    {study.outcome}
                  </span>
                  <span className="font-label text-[11px] lg:text-[12px] font-medium text-on-surface-variant uppercase tracking-[0.03em] whitespace-nowrap">
                    {study.companyYear}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>
      ) : (
        <div
          id="panel-bench"
          role="tabpanel"
          aria-labelledby="tab-bench"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 items-stretch"
        >
          {BENCHMARKS.map((bench) => {
            const linkedStudy = CASE_STUDIES.find((s) => s.id === bench.linkedStudyId);
            return (
              <article
                key={bench.id}
                className="h-full bg-surface-container-low border border-outline-variant rounded-sm p-5 lg:p-6 flex flex-col justify-between gap-4"
              >
                <header className="flex flex-col gap-1.5">
                  <span className="font-label text-[11px] lg:text-[12px] font-medium text-secondary uppercase tracking-[0.04em]">
                    {bench.kicker}
                  </span>
                  <h3 className="font-headline text-[20px] leading-[26px] lg:text-[24px] lg:leading-[30px] tracking-[-0.015em] font-semibold text-on-surface">
                    {bench.title}
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] lg:text-[14px] lg:leading-[22px] text-on-surface-variant">
                    {bench.summary}
                  </p>
                </header>

                <div className="grid grid-cols-2 gap-3 lg:gap-4 pt-1">
                  <div className="bg-surface-container-lowest border border-outline-variant rounded-xs p-3 lg:p-4">
                    <span className="font-label text-[11px] font-medium text-on-surface-variant uppercase block mb-1">
                      {bench.beforeLabel}
                    </span>
                    <span className="font-headline text-[19px] sm:text-[22px] lg:text-[24px] font-semibold text-on-surface tabular-nums">
                      {bench.beforeValue}
                    </span>
                  </div>
                  <div className="bg-surface-container-lowest border border-outline-variant rounded-xs p-3 lg:p-4">
                    <span className="font-label text-[11px] font-medium text-primary uppercase block mb-1">
                      {bench.afterLabel}
                    </span>
                    <span className="font-headline text-[19px] sm:text-[22px] lg:text-[24px] font-semibold text-primary tabular-nums">
                      {bench.afterValue}
                    </span>
                  </div>
                </div>

                {linkedStudy && (
                  <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2 no-print">
                    <span className="font-label text-[11px] text-on-surface-variant uppercase">
                      {linkedStudy.companyYear}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectStudy(linkedStudy)}
                      className="inline-flex items-center gap-1 font-label text-[12px] font-medium text-primary hover:text-primary-container transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs cursor-pointer"
                    >
                      <span>View architecture</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </footer>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
