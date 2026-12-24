import { useEffect, useState } from 'react';
import { Check, Copy, Download, Menu, X } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resume';

const NAV_LINKS = [
  { href: '#architecture', id: 'architecture', label: 'Architecture' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#stack', id: 'stack', label: 'Stack' },
];

export function Header({ onCopyEmail, onOpenExport, onOpenContact, emailCopied, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant no-print">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand + compact availability indicator on tablet/desktop */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#overview"
            className="font-headline text-[17px] sm:text-[18px] font-semibold tracking-tight text-on-surface whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
          >
            {RESUME_PROFILE.brand}
          </a>
          <span
            role="status"
            className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 bg-surface-variant text-primary rounded-xs font-label text-[11px] font-medium uppercase tracking-[0.04em] whitespace-nowrap shrink-0"
          >
            <span aria-hidden="true" className="inline-block w-1.5 h-1.5 bg-primary rounded-full" />
            <span className="hidden lg:inline">{RESUME_PROFILE.availability}</span>
            <span className="lg:hidden">{RESUME_PROFILE.availabilityShort}</span>
          </span>
        </div>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary sections" className="hidden sm:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`font-body text-[14px] font-semibold transition-colors duration-120 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 sm:px-3.5 bg-surface-container-lowest text-on-surface border border-outline-variant rounded-sm font-body text-[13px] sm:text-[14px] font-semibold transition-colors duration-120 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            {emailCopied ? (
              <Check className="w-4 h-4 text-primary" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden lg:inline">{emailCopied ? 'Copied' : 'Copy email'}</span>
            <span className="hidden sm:inline lg:hidden">{emailCopied ? 'Copied' : 'Email'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenExport}
            aria-haspopup="dialog"
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 sm:px-4 bg-primary text-on-primary rounded-sm font-body text-[13px] sm:text-[14px] font-semibold transition-colors duration-120 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span className="hidden lg:inline">Download PDF</span>
            <span className="lg:hidden">PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 bg-surface-container-lowest text-on-surface border border-outline-variant rounded-sm transition-colors duration-120 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile sections"
          className="sm:hidden border-t border-outline-variant bg-surface-container-lowest"
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-[44px] px-2 font-body text-[15px] font-semibold text-on-surface hover:bg-surface-container-low rounded-sm transition-colors duration-120"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="flex items-center min-h-[44px] px-2 text-left font-body text-[15px] font-semibold text-primary hover:bg-surface-container-low rounded-sm transition-colors duration-120 cursor-pointer"
            >
              Send inquiry
            </button>
            <div className="mt-2 pt-2 border-t border-outline-variant flex items-center justify-between px-2">
              <span className="font-label text-[11px] uppercase tracking-[0.04em] text-primary">
                {RESUME_PROFILE.availability}
              </span>
              <a
                href={`mailto:${RESUME_PROFILE.email}`}
                className="font-label text-[12px] text-on-surface-variant hover:text-primary"
              >
                {RESUME_PROFILE.email}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
