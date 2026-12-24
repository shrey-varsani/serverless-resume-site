import { useEffect, useRef } from 'react';
import { FileJson, FileText, Printer, X } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resume';

export function ExportModal({ open, onClose, onPrintEditorial, onPrintAts, onDownloadJson }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/45 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-outline-variant flex items-start justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
              Export Resume
            </span>
            <h2
              id="export-modal-title"
              className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface"
            >
              Choose format
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close export dialog"
            className="inline-flex items-center justify-center w-8 h-8 bg-surface-container-low border border-outline-variant rounded-sm text-on-surface hover:bg-surface-container transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-3">
          <button
            type="button"
            onClick={onPrintAts}
            className="w-full text-left p-4 bg-surface-container-lowest border border-primary rounded-xs hover:bg-surface-variant/35 transition-colors duration-120 flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <FileText className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="font-body text-[14px] font-semibold text-on-surface">
                  ATS-Friendly PDF
                </span>
                <span className="font-label text-[10px] uppercase tracking-[0.04em] text-primary">
                  Recommended
                </span>
              </div>
              <span className="font-body text-[12.5px] leading-[18px] text-on-surface-variant">
                Single-column black-and-white semantic layout optimized for automated resume
                parsers.
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onPrintEditorial}
            className="w-full text-left p-4 bg-surface-container-lowest border border-outline-variant rounded-xs hover:border-primary hover:bg-surface-container-low transition-colors duration-120 flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <Printer className="w-5 h-5 text-on-surface shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-[14px] font-semibold text-on-surface">
                Editorial Layout PDF
              </span>
              <span className="font-body text-[12.5px] leading-[18px] text-on-surface-variant">
                Visual Swiss-grid print version matching the live resume site design.
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onDownloadJson}
            className="w-full text-left p-4 bg-surface-container-low border border-outline-variant rounded-xs hover:border-secondary transition-colors duration-120 flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <FileJson className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <span className="font-body text-[14px] font-semibold text-on-surface">
                JSON Backup
              </span>
              <span className="font-body text-[12.5px] leading-[18px] text-on-surface-variant">
                Download full structured resume data ({RESUME_PROFILE.jsonFilename}).
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
