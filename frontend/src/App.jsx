import { useCallback, useEffect, useRef, useState } from 'react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { AtsPrintView } from './components/AtsPrintView';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactDrawer } from './components/ContactDrawer';
import { ExperienceSection } from './components/ExperienceSection';
import { ExportModal } from './components/ExportModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StackCredentialsSection } from './components/StackCredentialsSection';
import { Toast } from './components/Toast';
import {
  BENCHMARKS,
  CASE_STUDIES,
  CREDENTIALS,
  EXPERIENCE,
  IMPACT_METRICS,
  RESUME_PROFILE,
  STACK_CATEGORIES,
} from './data/resume';

const PHOTO_STORAGE_KEY = 'serverless_resume_photo_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState('architecture');
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [photoDataUrl, setPhotoDataUrl] = useState(() => {
    try {
      return window.localStorage.getItem(PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const toastTimerRef = useRef(null);
  const copiedTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (copiedTimerRef.current !== null) window.clearTimeout(copiedTimerRef.current);
    };
  }, []);

  // Scroll spy for crisp header nav state
  useEffect(() => {
    const ids = ['overview', 'architecture', 'experience', 'stack'];
    const sections = ids.map((id) => document.getElementById(id)).filter((el) => el !== null);
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Clear ATS print mode flag after browser print dialog closes
  useEffect(() => {
    const handleAfterPrint = () => {
      document.documentElement.removeAttribute('data-print-mode');
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  const handleCopyEmail = useCallback(() => {
    const email = RESUME_PROFILE.email;
    const markCopied = () => {
      setEmailCopied(true);
      showToast(`Copied ${email} to clipboard`);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => {
        setEmailCopied(false);
        copiedTimerRef.current = null;
      }, 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(markCopied)
        .catch(() => {
          const textarea = document.createElement('textarea');
          textarea.value = email;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          try {
            document.execCommand('copy');
          } catch {
            // Ignore fallback errors
          }
          document.body.removeChild(textarea);
          markCopied();
        });
    } else {
      markCopied();
    }
  }, [showToast]);

  const handlePrintEditorial = useCallback(() => {
    setExportOpen(false);
    document.documentElement.removeAttribute('data-print-mode');
    showToast(`Preparing editorial PDF: ${RESUME_PROFILE.pdfFilename}`);
    window.setTimeout(() => window.print(), 180);
  }, [showToast]);

  const handlePrintAts = useCallback(() => {
    setExportOpen(false);
    document.documentElement.setAttribute('data-print-mode', 'ats');
    showToast('Preparing ATS-friendly single-column PDF');
    window.setTimeout(() => window.print(), 180);
  }, [showToast]);

  const handleDownloadJson = useCallback(() => {
    const payload = {
      schemaVersion: '1.0',
      exportedAt: new Date().toISOString(),
      profile: RESUME_PROFILE,
      impactMetrics: IMPACT_METRICS,
      caseStudies: CASE_STUDIES,
      benchmarks: BENCHMARKS,
      experience: EXPERIENCE,
      stack: STACK_CATEGORIES,
      credentials: CREDENTIALS,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = RESUME_PROFILE.jsonFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportOpen(false);
    showToast(`Downloaded ${RESUME_PROFILE.jsonFilename}`);
  }, [showToast]);

  const handleUploadPhoto = useCallback(
    (dataUrl) => {
      setPhotoDataUrl(dataUrl);
      try {
        window.localStorage.setItem(PHOTO_STORAGE_KEY, dataUrl);
        showToast('Portrait photo updated and saved locally');
      } catch {
        showToast('Photo loaded (storage full — session only)');
      }
    },
    [showToast],
  );

  const handleRemovePhoto = useCallback(() => {
    setPhotoDataUrl(null);
    try {
      window.localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('Restored monogram emblem');
  }, [showToast]);

  const handleToggleSkill = useCallback(
    (skill) => {
      setActiveSkill((prev) => {
        const next = prev === skill ? null : skill;
        if (next) {
          setActiveTab('architecture');
          showToast(`Highlighting systems using ${next}`);
        } else {
          showToast('Cleared technology filter');
        }
        return next;
      });
    },
    [showToast],
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        onCopyEmail={handleCopyEmail}
        onOpenExport={() => setExportOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        emailCopied={emailCopied}
        activeSection={activeSection}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 flex flex-col gap-12 sm:gap-14 lg:gap-16">
        <div className="no-ats-print flex flex-col gap-12 sm:gap-14 lg:gap-16">
          <HeroSection
            onCopyEmail={handleCopyEmail}
            onOpenContact={() => setContactOpen(true)}
            photoDataUrl={photoDataUrl}
            onUploadPhoto={handleUploadPhoto}
            onRemovePhoto={handleRemovePhoto}
            onPhotoError={showToast}
          />

          <ArchitectureSection
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onSelectStudy={setSelectedStudy}
            activeSkill={activeSkill}
          />

          <ExperienceSection activeSkill={activeSkill} />

          <StackCredentialsSection
            activeSkill={activeSkill}
            onToggleSkill={handleToggleSkill}
            onClearSkill={() => setActiveSkill(null)}
          />
        </div>

        <AtsPrintView />
      </main>

      <Footer onCopyEmail={handleCopyEmail} onOpenContact={() => setContactOpen(true)} />

      <CaseStudyModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />

      <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} onToast={showToast} />

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        onPrintEditorial={handlePrintEditorial}
        onPrintAts={handlePrintAts}
        onDownloadJson={handleDownloadJson}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
