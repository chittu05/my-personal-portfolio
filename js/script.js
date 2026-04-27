document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if(hamburger) hamburger.classList.remove('active');
      if(navMenu) navMenu.classList.remove('active');
    });
  });

  // Skills Data with Icons
  const skills = [
    { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#E34F26' },
    { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#1572B6' },
    { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#F7DF1E' },
    { name: 'React.js', icon: 'fa-brands fa-react', color: '#61DAFB' },
    { name: 'Node.js', icon: 'fa-brands fa-node-js', color: '#339933' },
    { name: 'MongoDB', icon: 'fa-solid fa-database', color: '#47A248' },
    { name: 'C / C++', icon: 'fa-solid fa-code', color: '#00599C' },
    { name: 'Java', icon: 'fa-brands fa-java', color: '#007396' },
    { name: 'Python', icon: 'fa-brands fa-python', color: '#3776AB' },
  ];

  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skills.forEach(skill => {
      const card = document.createElement('div');
      card.className = 'skill-card';
      card.innerHTML = `
        <i class="${skill.icon} skill-icon" style="color: ${skill.color}"></i>
        <span class="skill-name">${skill.name}</span>
      `;
      skillsGrid.appendChild(card);
    });
  }

  // Projects Data - Kept 3 projects to ensure 3-in-a-row layout looks perfect
  const projects = [
    {
      title: "E-Commerce Store",
      description: "A full-stack MERN application with a product catalog, shopping cart, and secure user authentication system.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "#",
      icon: "fa-solid fa-cart-shopping"
    },
    {
      title: "Task Management App",
      description: "A beautiful drag-and-drop task management tool to help users organize their daily workflow efficiently.",
      tech: ["React", "Tailwind", "Firebase"],
      github: "#",
      icon: "fa-solid fa-list-check"
    },
    {
      title: "Weather Dashboard",
      description: "A responsive web application that fetches real-time weather data and forecasts using a public API.",
      tech: ["JavaScript", "HTML5", "CSS3", "API"],
      github: "#",
      icon: "fa-solid fa-cloud-sun"
    }
  ];

  const projectGrid = document.getElementById('project-grid');
  if (projectGrid) {
    projects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';
      
      const techBadges = project.tech.map(t => `<span class="tech-badge">${t}</span>`).join('');

      card.innerHTML = `
        <div class="project-image">
          <i class="${project.icon}"></i>
        </div>
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="tech-stack">
            ${techBadges}
          </div>
          <div class="project-links">
            <a href="${project.github}" class="btn btn-outline" target="_blank">
              <i class="fa-brands fa-github"></i> Source Code
            </a>
          </div>
        </div>
      `;
      projectGrid.appendChild(card);
    });
  }

  // Scroll Animations
  const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up, .reveal-fade');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    root: null,
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});
