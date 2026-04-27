import styles from './Projects.module.css';

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Store",
      description: "A dummy full-stack MERN application with a product catalog, shopping cart, and user authentication.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "#",
      live: "#"
    },
    {
      title: "Task Management App",
      description: "A drag-and-drop task management tool to help users organize their daily workflow efficiently.",
      tech: ["React", "CSS Modules", "Context API"],
      github: "#",
      live: "#"
    },
    {
      title: "Weather Dashboard",
      description: "A responsive web application that fetches real-time weather data using a public API.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className={styles.projectGrid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.description}</p>
                <div className={styles.techStack}>
                  {project.tech.map((tech, i) => (
                    <span key={i} className={styles.techBadge}>{tech}</span>
                  ))}
                </div>
              </div>
              <div className={styles.projectLinks}>
                <a href={project.github} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>GitHub</a>
                <a href={project.live} className="btn" style={{ padding: '0.5rem 1rem' }}>Live Demo</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
