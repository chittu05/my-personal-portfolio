import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className={styles.aboutContent}>
          <div className={styles.textContent}>
            <p>
              Hello! My name is Chitta Padarabinda Behera. I am a B.Tech Computer Science student with a strong passion for web development, specifically using the MERN stack.
            </p>
            <p>
              I am constantly exploring new technologies and building projects to hone my skills. I enjoy the process of bringing ideas to life through code and I am eager to learn, grow, and improve my technical abilities in a professional environment.
            </p>
          </div>
          <div className={styles.statsContainer}>
            <div className={styles.statBox}>
              <h3>Education</h3>
              <p>B.Tech Computer Science</p>
            </div>
            <div className={styles.statBox}>
              <h3>Interests</h3>
              <p>Web Development, Coding, Learning new Tech</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
