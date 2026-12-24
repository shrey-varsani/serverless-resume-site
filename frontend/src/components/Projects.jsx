function Projects({ projects }) {
  return (
    <section className="section" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="section-title">
        Projects
      </h2>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.title} className="project-item">
            <article>
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  Source
                </a>
              </div>
              <p className="project-description">{project.description}</p>
              <ul className="tag-list" aria-label={`${project.title} technologies`}>
                {project.techStack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;
