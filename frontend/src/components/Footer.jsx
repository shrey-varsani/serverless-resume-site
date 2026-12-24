function Footer({ name, visitorCounter }) {
  return (
    <footer className="site-footer">
      <span className="muted">{name}</span>
      <span
        className="visitor-counter-slot"
        data-slot="visitor-counter"
        aria-live="polite"
      >
        {visitorCounter ?? "Views: —"}
      </span>
    </footer>
  );
}

export default Footer;
