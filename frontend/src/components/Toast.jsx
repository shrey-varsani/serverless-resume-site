import { CheckCircle2 } from 'lucide-react';

export function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 max-w-[calc(100vw-2rem)] bg-inverse-surface text-inverse-on-surface px-4 py-2.5 rounded-sm border border-outline-variant flex items-center gap-2 no-print"
    >
      <CheckCircle2 className="w-4 h-4 shrink-0 text-on-primary-container" aria-hidden="true" />
      <span className="font-body text-[13px] leading-[20px] truncate">{message}</span>
    </div>
  );
}
