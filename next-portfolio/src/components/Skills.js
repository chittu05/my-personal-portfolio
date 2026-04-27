import styles from './Skills.module.css';

export default function Skills() {
  const skills = [
    { name: 'HTML & CSS', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Intermediate' },
    { name: 'React.js', level: 'Beginner' },
    { name: 'Node.js & Express', level: 'Beginner' },
    { name: 'MongoDB', level: 'Beginner' },
    { name: 'C / C++', level: 'Intermediate' },
    { name: 'Java', level: 'Basic' },
    { name: 'Python', level: 'Basic' },
  ];

  return (
    <section id="skills" className="section" style={{ backgroundColor: 'var(--secondary-color)' }}>
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <div key={index} className={styles.skillCard}>
              <h3 className={styles.skillName}>{skill.name}</h3>
              <p className={styles.skillLevel}>{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
