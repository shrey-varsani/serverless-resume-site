import { RESUME_PROFILE } from '../data/resume';

export function Footer({ onCopyEmail, onOpenContact, visitorCounter }) {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low no-print">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4">
        <span className="font-label text-[11px] lg:text-[12px] font-medium text-on-surface-variant uppercase tracking-[0.04em]">
          <span className="hidden md:inline">{RESUME_PROFILE.footerMeta}</span>
          <span className="md:hidden">{RESUME_PROFILE.footerMetaShort}</span>
        </span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {/* Day 3 visitor counter slot — wire API Gateway + Lambda + DynamoDB here */}
          <span
            className="visitor-counter-slot font-label text-[11px] lg:text-[12px] font-medium text-on-surface-variant tabular-nums"
            data-slot="visitor-counter"
            aria-live="polite"
          >
            {visitorCounter ?? 'Views: —'}
          </span>
          <span aria-hidden="true" className="text-outline-variant">
            ·
          </span>
          <button
            type="button"
            onClick={onOpenContact}
            className="font-label text-[12px] font-medium text-primary hover:text-primary-container transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs cursor-pointer"
          >
            Send inquiry
          </button>
          <span aria-hidden="true" className="text-outline-variant">
            ·
          </span>
          <button
            type="button"
            onClick={onCopyEmail}
            className="font-label text-[12px] font-medium text-on-surface-variant hover:text-primary transition-colors duration-120 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs cursor-pointer"
          >
            {RESUME_PROFILE.email}
          </button>
        </div>
      </div>
    </footer>
  );
}
