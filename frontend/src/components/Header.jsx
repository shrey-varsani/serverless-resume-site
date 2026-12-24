function Header({ header, actions }) {
  const { name, role, email, location, links } = header;

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="header-identity">
          <h1>{name}</h1>
          <p className="header-role">{role}</p>
          <p className="header-meta muted">{location}</p>
        </div>
        {actions ? <div className="header-actions">{actions}</div> : null}
      </div>

      <nav className="header-links" aria-label="Contact and profiles">
        <a href={`mailto:${email}`}>{email}</a>
        <span className="link-separator" aria-hidden="true">
          ·
        </span>
        <a href={links.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span className="link-separator" aria-hidden="true">
          ·
        </span>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </nav>
    </header>
  );
}

export default Header;
