function Skills({ skills }) {
  return (
    <section className="section" aria-labelledby="skills-heading">
      <h2 id="skills-heading" className="section-title">
        Skills
      </h2>
      <dl className="skills-list">
        {skills.map((group) => (
          <div key={group.category} className="skill-group">
            <dt className="skill-category">{group.category}</dt>
            <dd className="skill-items">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Skills;
