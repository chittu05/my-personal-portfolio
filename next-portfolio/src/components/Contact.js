import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className={styles.contactContainer}>
          <div className={styles.contactInfo}>
            <h3>Let's Connect!</h3>
            <p>
              I am currently looking for new opportunities, and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink}>GitHub</a>
              <a href="#" className={styles.socialLink}>LinkedIn</a>
              <a href="mailto:your.email@example.com" className={styles.socialLink}>Email Me</a>
            </div>
          </div>
          <form className={styles.contactForm}>
            <div className={styles.formGroup}>
              <input type="text" placeholder="Your Name" required className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <input type="email" placeholder="Your Email" required className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <textarea placeholder="Your Message" rows="5" required className={styles.input}></textarea>
            </div>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
