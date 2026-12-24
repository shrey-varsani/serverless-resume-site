import { useRef } from 'react';
import { Briefcase, Camera, Code2, Mail, MessageSquare, Trash2 } from 'lucide-react';
import { IMPACT_METRICS, RESUME_PROFILE } from '../data/resume';

const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function HeroSection({
  onCopyEmail,
  onOpenContact,
  photoDataUrl,
  onUploadPhoto,
  onRemovePhoto,
  onPhotoError,
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      onPhotoError('Please choose a PNG, JPEG, or WebP image.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      onPhotoError('Photo must be 3 MB or smaller.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPhoto(reader.result);
      } else {
        onPhotoError('Could not read the selected image.');
      }
    };
    reader.onerror = () => {
      onPhotoError('Could not read the selected image.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="overview"
      className="grid grid-cols-1 sm:grid-cols-8 lg:grid-cols-12 gap-6 lg:gap-8 items-start border-b border-outline-variant pb-10 lg:pb-12"
    >
      {/* Print-only compact identity bar */}
      <div className="hidden print-only sm:col-span-8 lg:col-span-12 border-b border-outline-variant pb-2 mb-1">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-headline text-[20px] font-bold text-on-surface">
            {RESUME_PROFILE.fullName}
          </span>
          <span className="font-label text-[11px] text-on-surface-variant">
            {RESUME_PROFILE.email} · {RESUME_PROFILE.githubLabel}
          </span>
        </div>
      </div>

      {/* Left Intro Column */}
      <div className="sm:col-span-5 lg:col-span-8 flex flex-col gap-4 lg:gap-6 min-w-0">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="inline-flex items-center px-2 py-1 bg-surface-variant text-primary rounded-xs font-label text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.04em]">
            {RESUME_PROFILE.badge}
          </span>
          <span className="font-label text-[11px] sm:text-[12px] font-medium text-on-surface-variant uppercase tracking-[0.03em] tabular-nums">
            <span className="hidden lg:inline">{RESUME_PROFILE.location}</span>
            <span className="lg:hidden">{RESUME_PROFILE.locationShort}</span>
          </span>
        </div>

        <h1 className="font-headline text-[34px] leading-[40px] sm:text-[44px] sm:leading-[50px] lg:text-[52px] lg:leading-[58px] tracking-[-0.02em] font-bold text-on-surface text-balance">
          {RESUME_PROFILE.title}
        </h1>

        <p className="font-body text-[15px] leading-[24px] lg:text-[18px] lg:leading-[28px] text-on-surface-variant max-w-prose text-pretty">
          {RESUME_PROFILE.summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1">
          <button
            type="button"
            onClick={onOpenContact}
            className="no-print inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-primary hover:text-primary-container transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Send inquiry</span>
          </button>

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-1.5 font-label text-[12px] font-medium text-on-surface hover:text-primary transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs cursor-pointer"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{RESUME_PROFILE.email}</span>
          </button>

          <a
            href={RESUME_PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-[12px] font-medium text-on-surface-variant hover:text-primary transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
          >
            <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{RESUME_PROFILE.githubLabel}</span>
          </a>

          <a
            href={RESUME_PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 font-label text-[12px] font-medium text-on-surface-variant hover:text-primary transition-colors duration-120 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
          >
            <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{RESUME_PROFILE.linkedinLabel}</span>
          </a>
        </div>
      </div>

      {/* Right Framed Monogram / Optional Uploaded Photo Card */}
      <div className="sm:col-span-3 lg:col-span-4 flex sm:justify-end">
        <div className="group w-full max-w-[190px] sm:max-w-[210px] lg:max-w-[260px] bg-surface-container-lowest border border-outline-variant rounded-sm p-2">
          <div className="relative w-full aspect-square rounded-xs bg-surface-container-low border border-outline-variant/60 overflow-hidden flex items-center justify-center">
            {photoDataUrl ? (
              <img
                src={photoDataUrl}
                alt={`Portrait of ${RESUME_PROFILE.fullName}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <svg
                  viewBox="0 0 240 240"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="swiss-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="#C0C9BF"
                        strokeWidth="0.6"
                        strokeOpacity="0.55"
                      />
                    </pattern>
                  </defs>
                  <rect width="240" height="240" fill="url(#swiss-grid)" />
                  <circle
                    cx="120"
                    cy="120"
                    r="82"
                    fill="none"
                    stroke="#004526"
                    strokeWidth="1"
                    strokeOpacity="0.18"
                    strokeDasharray="3 4"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="60"
                    fill="#FFFFFF"
                    fillOpacity="0.88"
                    stroke="#C0C9BF"
                    strokeWidth="1"
                  />
                  <circle cx="120" cy="38" r="3.5" fill="#004526" />
                  <circle cx="191" cy="161" r="3.5" fill="#904D00" />
                  <circle cx="49" cy="161" r="3.5" fill="#1B5E3A" />
                  <line
                    x1="120"
                    y1="38"
                    x2="120"
                    y2="60"
                    stroke="#004526"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                  />
                  <line
                    x1="191"
                    y1="161"
                    x2="172"
                    y2="150"
                    stroke="#904D00"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                  />
                  <line
                    x1="49"
                    y1="161"
                    x2="68"
                    y2="150"
                    stroke="#1B5E3A"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                  />
                </svg>
                <div className="relative flex flex-col items-center justify-center text-center select-none">
                  <span className="font-headline text-[42px] sm:text-[46px] lg:text-[54px] leading-none font-bold tracking-[-0.04em] text-primary">
                    {RESUME_PROFILE.initials}
                  </span>
                  <span className="mt-1.5 font-label text-[10px] tracking-[0.12em] uppercase text-on-surface-variant">
                    {RESUME_PROFILE.emblemSubtitle}
                  </span>
                </div>
              </>
            )}

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Subtle hover/focus upload overlay for pointer devices */}
            <div className="no-print absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-on-surface/75 via-on-surface/40 to-transparent flex items-center justify-end gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-120">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label={photoDataUrl ? 'Replace portrait photo' : 'Upload portrait photo'}
                className="inline-flex items-center gap-1 px-2 py-1 bg-surface-container-lowest/95 text-on-surface rounded-xs font-label text-[10px] font-medium uppercase tracking-[0.03em] hover:bg-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <Camera className="w-3 h-3" aria-hidden="true" />
                <span>{photoDataUrl ? 'Replace' : 'Photo'}</span>
              </button>
              {photoDataUrl && (
                <button
                  type="button"
                  onClick={onRemovePhoto}
                  aria-label="Remove portrait photo"
                  className="inline-flex items-center justify-center w-6 h-6 bg-surface-container-lowest/95 text-error rounded-xs hover:bg-surface-container-lowest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-2">
            <span className="font-label text-[11px] font-medium text-on-surface-variant uppercase tracking-[0.04em]">
              {RESUME_PROFILE.experienceTag}
            </span>
            <span className="font-label text-[11px] font-medium text-primary uppercase tracking-[0.04em] tabular-nums">
              {RESUME_PROFILE.regionTag}
            </span>
          </div>
        </div>
      </div>

      {/* Full-Width 3-Column Swiss Grid Impact Strip */}
      <div className="sm:col-span-8 lg:col-span-12 grid grid-cols-1 sm:grid-cols-3 border border-outline-variant rounded-sm bg-surface-container-lowest divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
        {IMPACT_METRICS.map((metric) => {
          const valueColor =
            metric.accent === 'primary'
              ? 'text-primary'
              : metric.accent === 'secondary'
                ? 'text-secondary'
                : 'text-on-surface';

          return (
            <div key={metric.label} className="p-4 sm:p-5 lg:p-6 flex flex-col gap-1">
              <span className="font-label text-[11px] lg:text-[12px] font-medium text-on-surface-variant uppercase tracking-[0.04em]">
                {metric.label}
              </span>
              <span
                className={`font-headline text-[26px] leading-[32px] lg:text-[32px] lg:leading-[38px] font-semibold tracking-[-0.02em] tabular-nums ${valueColor}`}
              >
                {metric.value}
              </span>
              <span className="font-body text-[13px] leading-[20px] text-on-surface-variant">
                {metric.detail}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
