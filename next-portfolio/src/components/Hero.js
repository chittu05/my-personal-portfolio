import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={`${styles.hero} section`}>
      <div className={`container ${styles.heroContent}`}>
        <div className={styles.heroText}>
          <p className={styles.greeting}>Hi, I am</p>
          <h1 className={styles.name}>Chitta Padarabinda Behera</h1>
          <h2 className={styles.tagline}>B.Tech CS Student & MERN Stack Developer</h2>
          <p className={styles.description}>
            I'm interested in building projects, eager to learn, grow, and improve my technical skills.
          </p>
          <div className={styles.actions}>
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        <div className={styles.heroImage}>
          {/* Using a styling placeholder. You can replace this with next/image later */}
          <div className={styles.imagePlaceholder}>
            <span>Photo Here</span>
          </div>
        </div>
      </div>
    </section>
  );
}
