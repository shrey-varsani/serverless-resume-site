function Education({ education }) {
  return (
    <section className="section" aria-labelledby="education-heading">
      <h2 id="education-heading" className="section-title">
        Education
      </h2>
      <ul className="education-list">
        {education.map((entry) => (
          <li key={entry.degree} className="education-item">
            <div className="education-row">
              <h3 className="education-degree">{entry.degree}</h3>
              <span className="education-date muted">
                Expected {entry.expectedGraduation}
              </span>
            </div>
            <p className="education-institution muted">
              {entry.institution}
              {entry.location ? ` · ${entry.location}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Education;
