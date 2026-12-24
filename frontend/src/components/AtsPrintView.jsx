import {
  CASE_STUDIES,
  CREDENTIALS,
  EXPERIENCE,
  IMPACT_METRICS,
  RESUME_PROFILE,
  STACK_CATEGORIES,
} from '../data/resume';

/**
 * Semantic, single-column, graphics-free resume layout rendered strictly
 * during ATS-friendly PDF print export (`html[data-print-mode="ats"]`).
 */
export function AtsPrintView() {
  return (
    <article className="ats-only w-full max-w-[8.5in] mx-auto text-black">
      <div className="border-b border-black pb-3 mb-4">
        <h1 className="text-[20pt] font-bold leading-tight">{RESUME_PROFILE.fullName}</h1>
        <p className="text-[11pt] font-semibold mt-0.5">{RESUME_PROFILE.title}</p>
        <p className="text-[9.5pt] mt-1">
          {RESUME_PROFILE.location} | {RESUME_PROFILE.email} | {RESUME_PROFILE.githubLabel} |{' '}
          {RESUME_PROFILE.linkedinLabel}
        </p>
      </div>

      <section className="mb-4">
        <h2 className="text-[11pt] font-bold uppercase border-b border-gray-400 pb-0.5 mb-1.5">
          Summary
        </h2>
        <p className="text-[10pt] leading-[1.45]">{RESUME_PROFILE.summary}</p>
        <p className="text-[9.5pt] mt-1.5">
          Key Outcomes:{' '}
          {IMPACT_METRICS.map((m) => `${m.label}: ${m.value} (${m.detail})`).join(' | ')}
        </p>
      </section>

      <section className="mb-4">
        <h2 className="text-[11pt] font-bold uppercase border-b border-gray-400 pb-0.5 mb-2">
          Experience
        </h2>
        {EXPERIENCE.map((item) => (
          <div key={item.id} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h3 className="text-[10.5pt] font-bold">
                {item.role} — {item.company}
              </h3>
              <span className="text-[9.5pt]">{item.period}</span>
            </div>
            <p className="text-[9.5pt] mb-1">{item.location}</p>
            <ul className="list-disc pl-5 text-[10pt] leading-[1.4]">
              {item.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="text-[9pt] mt-1">Technologies: {item.stack.join(', ')}</p>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <h2 className="text-[11pt] font-bold uppercase border-b border-gray-400 pb-0.5 mb-2">
          Selected Cloud &amp; Backend Projects
        </h2>
        {CASE_STUDIES.map((study) => (
          <div key={study.id} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h3 className="text-[10.5pt] font-bold">{study.title}</h3>
              <span className="text-[9.5pt]">{study.companyYear}</span>
            </div>
            <p className="text-[10pt] leading-[1.4]">{study.summary}</p>
            <p className="text-[9.5pt] mt-0.5">
              Outcome: {study.outcome} | Stack: {study.tags.join(', ')}
            </p>
          </div>
        ))}
      </section>

      <section className="mb-4">
        <h2 className="text-[11pt] font-bold uppercase border-b border-gray-400 pb-0.5 mb-1.5">
          Technical Skills
        </h2>
        {STACK_CATEGORIES.map((cat) => (
          <p key={cat.label} className="text-[10pt] leading-[1.45]">
            <strong>{cat.label}:</strong> {cat.items.join(', ')}
          </p>
        ))}
      </section>

      <section>
        <h2 className="text-[11pt] font-bold uppercase border-b border-gray-400 pb-0.5 mb-1.5">
          Certifications and Education
        </h2>
        <ul className="list-disc pl-5 text-[10pt] leading-[1.4]">
          {CREDENTIALS.map((cred) => (
            <li key={cred.id}>
              <strong>{cred.title}</strong> ({cred.subtitle})
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
