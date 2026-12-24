function Summary({ text }) {
  return (
    <section className="section" aria-labelledby="summary-heading">
      <h2 id="summary-heading" className="section-title">
        Summary
      </h2>
      <p className="summary-text">{text}</p>
    </section>
  );
}

export default Summary;
