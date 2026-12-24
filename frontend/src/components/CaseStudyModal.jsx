import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock,
  ShieldCheck,
  X,
} from 'lucide-react';

export function CaseStudyModal({ study, onClose }) {
  const closeButtonRef = useRef(null);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  useEffect(() => {
    setActiveNodeIndex(0);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && document.activeElement?.tagName !== 'BUTTON') {
        setActiveNodeIndex((prev) => (prev + 1) % study.diagramNodes.length);
      } else if (e.key === 'ArrowLeft' && document.activeElement?.tagName !== 'BUTTON') {
        setActiveNodeIndex(
          (prev) => (prev - 1 + study.diagramNodes.length) % study.diagramNodes.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  const nodes = study.diagramNodes;
  const activeNode = nodes[activeNodeIndex] ?? nodes[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-on-surface/45 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[820px] max-h-[92vh] sm:max-h-[88vh] overflow-y-auto bg-surface-container-lowest border border-outline-variant rounded-t-sm sm:rounded-sm flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-surface-container-lowest border-b border-outline-variant px-5 py-4 lg:px-6 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
              {study.companyYear} · {study.role}
            </span>
            <h3
              id="case-study-modal-title"
              className="font-headline text-[22px] leading-[28px] lg:text-[26px] lg:leading-[32px] font-semibold tracking-[-0.02em] text-on-surface"
            >
              {study.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex items-center justify-center w-9 h-9 bg-surface-container-low text-on-surface border border-outline-variant rounded-sm hover:bg-surface-container transition-colors duration-120 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 lg:p-6 flex flex-col gap-6">
          {/* Interactive Serverless Topology Diagram + Layer Inspector */}
          <div className="bg-surface-container-low border border-outline-variant rounded-sm p-4 lg:p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
                  Interactive System Topology
                </span>
                <span className="font-body text-[12px] text-on-surface-variant">
                  {study.diagramCaption} — select any node to inspect configuration
                </span>
              </div>

              {/* Step walkthrough controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveNodeIndex((prev) => (prev - 1 + nodes.length) % nodes.length)
                  }
                  aria-label="Previous architecture layer"
                  className="inline-flex items-center justify-center w-8 h-8 bg-surface-container-lowest border border-outline-variant rounded-xs text-on-surface hover:border-primary hover:text-primary transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-label text-[11px] font-medium text-on-surface-variant tabular-nums px-1">
                  {activeNodeIndex + 1} / {nodes.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveNodeIndex((prev) => (prev + 1) % nodes.length)}
                  aria-label="Next architecture layer"
                  className="inline-flex items-center justify-center w-8 h-8 bg-surface-container-lowest border border-outline-variant rounded-xs text-on-surface hover:border-primary hover:text-primary transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Clickable Node Chain */}
            <div
              role="tablist"
              aria-label="Architecture layers"
              className="flex flex-col sm:flex-row sm:items-stretch gap-2"
            >
              {nodes.map((node, idx) => {
                const isSelected = idx === activeNodeIndex;
                const activeClasses =
                  node.tone === 'secondary'
                    ? 'border-secondary bg-surface-container-lowest ring-1 ring-secondary'
                    : 'border-primary bg-surface-variant/65 ring-1 ring-primary';
                const inactiveClasses =
                  node.tone === 'primary'
                    ? 'border-outline-variant bg-surface-container-lowest hover:border-primary'
                    : node.tone === 'secondary'
                      ? 'border-outline-variant bg-surface-container-lowest hover:border-secondary'
                      : 'border-outline-variant bg-surface-container-lowest hover:border-outline';
                const labelClass =
                  node.tone === 'primary'
                    ? 'text-primary'
                    : node.tone === 'secondary'
                      ? 'text-secondary'
                      : 'text-on-surface';

                return (
                  <div key={node.id} className="contents">
                    <button
                      type="button"
                      role="tab"
                      id={`node-tab-${node.id}`}
                      aria-selected={isSelected}
                      aria-controls={`node-panel-${node.id}`}
                      onClick={() => setActiveNodeIndex(idx)}
                      className={`sm:flex-1 sm:min-w-0 border rounded-xs px-3 py-2.5 flex flex-col items-center justify-center text-center transition-all duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                        isSelected ? activeClasses : inactiveClasses
                      }`}
                    >
                      <span className="font-label text-[10px] uppercase tracking-[0.04em] text-on-surface-variant tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-body text-[13px] font-semibold leading-tight mt-0.5 ${labelClass}`}
                      >
                        {node.label}
                      </span>
                      <span className="font-label text-[10px] text-on-surface-variant mt-0.5 tabular-nums">
                        {node.sublabel}
                      </span>
                    </button>
                    {idx < nodes.length - 1 && (
                      <div className="shrink-0 flex items-center justify-center text-outline py-0.5 sm:py-0">
                        <ArrowRight
                          className={`w-4 h-4 rotate-90 sm:rotate-0 transition-colors duration-120 ${
                            idx === activeNodeIndex ? 'text-primary' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Layer Detail Inspector */}
            {activeNode && (
              <div
                id={`node-panel-${activeNode.id}`}
                role="tabpanel"
                aria-labelledby={`node-tab-${activeNode.id}`}
                className="bg-surface-container-lowest border border-outline-variant rounded-xs p-4 flex flex-col gap-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-outline-variant pb-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
                      {activeNode.layer}
                    </span>
                    <h4 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                      {activeNode.service}
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="inline-flex items-center gap-1 font-label text-[11px] text-on-surface-variant tabular-nums">
                      <Activity className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      {activeNode.throughput}
                    </span>
                    <span className="inline-flex items-center gap-1 font-label text-[11px] text-on-surface-variant tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                      {activeNode.latency}
                    </span>
                  </div>
                </div>

                <p className="font-body text-[13.5px] leading-[21px] text-on-surface-variant">
                  {activeNode.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] font-medium text-on-surface uppercase tracking-[0.04em]">
                      Runtime Configuration
                    </span>
                    <ul className="flex flex-col gap-1 list-disc pl-4 font-label text-[11.5px] leading-[18px] text-on-surface-variant">
                      {activeNode.config.map((cfg) => (
                        <li key={cfg}>{cfg}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <span className="inline-flex items-center gap-1 font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        Resilience &amp; Recovery
                      </span>
                      <p className="font-body text-[12.5px] leading-[19px] text-on-surface-variant">
                        {activeNode.resilience}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="inline-flex items-center gap-1 font-label text-[11px] font-medium text-secondary uppercase tracking-[0.04em]">
                        <CircleDollarSign className="w-3.5 h-3.5" aria-hidden="true" />
                        FinOps Impact
                      </span>
                      <p className="font-body text-[12.5px] leading-[19px] text-on-surface-variant">
                        {activeNode.costNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Measured Outcomes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border border-outline-variant rounded-sm bg-surface-container-lowest divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
            {study.benchmarks.map((row) => (
              <div key={row.label} className="p-4 flex flex-col gap-1">
                <span className="font-label text-[11px] text-on-surface-variant uppercase">
                  {row.label}
                </span>
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="font-headline text-[20px] font-semibold text-primary">
                    {row.after}
                  </span>
                  <span className="font-label text-[11px] text-secondary font-medium">
                    {row.delta}
                  </span>
                </div>
                <span className="font-body text-[12px] text-on-surface-variant tabular-nums">
                  from {row.before}
                </span>
              </div>
            ))}
          </div>

          {/* Problem */}
          <div className="flex flex-col gap-1.5">
            <h4 className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
              Problem Statement
            </h4>
            <p className="font-body text-[14px] leading-[22px] text-on-surface-variant">
              {study.problem}
            </p>
          </div>

          {/* Architectural Decisions */}
          <div className="flex flex-col gap-2">
            <h4 className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
              Architecture Decisions
            </h4>
            <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-[14px] leading-[22px] text-on-surface-variant">
              {study.architecture.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          {/* Trade-offs */}
          <div className="pt-4 border-t border-outline-variant flex flex-col gap-1">
            <h4 className="font-label text-[11px] font-medium text-secondary uppercase tracking-[0.04em]">
              Engineering Trade-off
            </h4>
            <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
              {study.tradeoffs}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
