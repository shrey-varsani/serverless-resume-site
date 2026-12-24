import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mail, Send, Trash2, X } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resume';

const INQUIRIES_STORAGE_KEY = 'serverless_resume_inquiries_v1';
const TOPICS = [
  'Internship / Full-Time Role',
  'Project Collaboration',
  'Cloud / DevOps Inquiry',
  'General Inquiry',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function loadSavedInquiries() {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactDrawer({ open, onClose, onToast }) {
  const nameInputRef = useRef(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!open) return;
    setHistory(loadSavedInquiries());
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const validate = () => {
    const next = {};
    if (name.trim().length < 2) {
      next.name = 'Enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 20) {
      next.message = 'Share a brief note (at least 20 characters).';
    } else if (message.trim().length > 1200) {
      next.message = 'Please keep your message under 1,200 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record = {
      id: `INQ-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      topic,
      message: message.trim(),
      createdAt: new Date().toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    const nextHistory = [record, ...history].slice(0, 5);
    setHistory(nextHistory);
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage quota issues
    }

    setSubmitted(record);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setErrors({});
    onToast(`Inquiry ${record.id} saved`);
  };

  const handleDeleteInquiry = (id) => {
    const nextHistory = history.filter((item) => item.id !== id);
    setHistory(nextHistory);
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore
    }
  };

  const buildMailtoUrl = (inq) => {
    const subject = encodeURIComponent(`[${inq.topic}] Inquiry from ${inq.name}`);
    const body = encodeURIComponent(
      `${inq.message}\n\n—\n${inq.name}${inq.company ? ` · ${inq.company}` : ''}\n${inq.email}`,
    );
    return `mailto:${RESUME_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-on-surface/45 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[460px] h-full overflow-y-auto bg-surface-container-lowest border-l border-outline-variant flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-surface-container-lowest border-b border-outline-variant px-5 py-4 flex items-start justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em]">
              Direct Contact · {RESUME_PROFILE.availabilityShort}
            </span>
            <h2
              id="contact-drawer-title"
              className="font-headline text-[22px] leading-[28px] font-semibold tracking-[-0.02em] text-on-surface"
            >
              Send an Inquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact drawer"
            className="inline-flex items-center justify-center w-9 h-9 bg-surface-container-low text-on-surface border border-outline-variant rounded-sm hover:bg-surface-container transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 p-5 flex flex-col gap-6">
          {submitted ? (
            <div className="border border-primary/40 bg-surface-variant/35 rounded-sm p-5 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em] tabular-nums">
                    Reference {submitted.id}
                  </span>
                  <h3 className="font-headline text-[18px] font-semibold text-on-surface">
                    Message drafted &amp; saved locally
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                    This showcase stores inquiries in your browser. Open it in your email app to
                    deliver directly to {RESUME_PROFILE.email}.
                  </p>
                </div>
              </div>

              <div className="border-t border-outline-variant pt-3 flex flex-col gap-1 text-[13px] text-on-surface-variant">
                <span>
                  <strong className="text-on-surface">Topic:</strong> {submitted.topic}
                </span>
                <span>
                  <strong className="text-on-surface">From:</strong> {submitted.name} (
                  {submitted.email})
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={buildMailtoUrl(submitted)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 bg-primary text-on-primary rounded-sm font-body text-[13px] font-semibold hover:bg-primary-container transition-colors duration-120"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center justify-center min-h-[40px] px-4 bg-surface-container-lowest text-on-surface border border-outline-variant rounded-sm font-body text-[13px] font-semibold hover:bg-surface-container-low transition-colors duration-120 cursor-pointer"
                >
                  New message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inq-name"
                  className="font-label text-[11px] font-medium uppercase tracking-[0.04em] text-on-surface"
                >
                  Name *
                </label>
                <input
                  ref={nameInputRef}
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'inq-name-error' : undefined}
                  placeholder="Alex Rivera"
                  className={`w-full min-h-[42px] px-3 bg-surface-container-lowest border rounded-xs font-body text-[14px] text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    errors.name ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                {errors.name && (
                  <span id="inq-name-error" className="font-body text-[12px] text-error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="inq-email"
                  className="font-label text-[11px] font-medium uppercase tracking-[0.04em] text-on-surface"
                >
                  Email *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'inq-email-error' : undefined}
                  placeholder="alex@company.com"
                  className={`w-full min-h-[42px] px-3 bg-surface-container-lowest border rounded-xs font-body text-[14px] text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    errors.email ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                {errors.email && (
                  <span id="inq-email-error" className="font-body text-[12px] text-error">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="inq-company"
                    className="font-label text-[11px] font-medium uppercase tracking-[0.04em] text-on-surface"
                  >
                    Company
                  </label>
                  <input
                    id="inq-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional"
                    className="w-full min-h-[42px] px-3 bg-surface-container-lowest border border-outline-variant rounded-xs font-body text-[14px] text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="inq-topic"
                    className="font-label text-[11px] font-medium uppercase tracking-[0.04em] text-on-surface"
                  >
                    Topic
                  </label>
                  <select
                    id="inq-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full min-h-[42px] px-2.5 bg-surface-container-lowest border border-outline-variant rounded-xs font-body text-[13.5px] text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="inq-message"
                    className="font-label text-[11px] font-medium uppercase tracking-[0.04em] text-on-surface"
                  >
                    Message *
                  </label>
                  <span className="font-label text-[11px] text-on-surface-variant tabular-nums">
                    {message.length} / 1200
                  </span>
                </div>
                <textarea
                  id="inq-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'inq-message-error' : undefined}
                  placeholder="Share role scope, timeline, or backend/cloud project details..."
                  className={`w-full px-3 py-2.5 bg-surface-container-lowest border rounded-xs font-body text-[14px] leading-[22px] text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-y ${
                    errors.message ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                {errors.message && (
                  <span id="inq-message-error" className="font-body text-[12px] text-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 bg-primary text-on-primary rounded-sm font-body text-[14px] font-semibold hover:bg-primary-container transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Validate &amp; Send Inquiry</span>
              </button>

              <p className="font-body text-[12px] text-on-surface-variant">
                Submissions are saved locally in your browser with a direct email handoff option.
              </p>
            </form>
          )}

          {/* Local History */}
          {history.length > 0 && (
            <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
              <span className="font-label text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.04em]">
                Recent Local Drafts ({history.length})
              </span>
              <ul className="flex flex-col gap-2">
                {history.map((item) => (
                  <li
                    key={item.id}
                    className="bg-surface-container-low border border-outline-variant rounded-xs p-3 flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[11px] font-medium text-primary tabular-nums">
                        {item.id} · {item.createdAt}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteInquiry(item.id)}
                        aria-label={`Delete draft ${item.id}`}
                        className="text-on-surface-variant hover:text-error transition-colors duration-120 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="font-body text-[13px] font-semibold text-on-surface">
                      {item.topic}
                    </span>
                    <span className="font-body text-[12px] text-on-surface-variant line-clamp-2">
                      {item.message}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
