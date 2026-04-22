import styles from "./Footer.module.css";
import { Link } from "react-router-dom";
import { Github, Linkedin, Globe, Mail, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        <div className={styles.brandSection}>
          <div className={styles.brand}>
            <Globe size={24} />
            <span>CountryExplorer</span>
          </div>

          <p className={styles.description}>
            Discover countries, explore cultures, and learn interesting facts
            from around the world through a clean and interactive experience.
          </p>

          <div className={styles.contactInfo}>
            <div className={styles.infoItem}>
              <Mail size={16} />
              <span>ahsansohail849@gmail.com</span>
            </div>

            <div className={styles.infoItem}>
              <MapPin size={16} />
              <span>Global Digital Project</span>
            </div>
          </div>
        </div>

        <div className={styles.linksSection}>
          <h3>Quick Links</h3>
          <div className={styles.links}>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/countries">Countries</Link>
          </div>
        </div>

        <div className={styles.socialSection}>
          <h3>Connect</h3>
          <p className={styles.socialText}>
            Follow the project and explore more updates.
          </p>

          <div className={styles.social}>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© 2026 CountryExplorer. All rights reserved.</p>
        <p>Built with React and passion for learning.</p>
      </div>
    </footer>
  );
}

export default Footer;