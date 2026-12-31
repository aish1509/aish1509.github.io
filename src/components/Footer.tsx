import { profile } from '../data/profile';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <h2 className="display">Let’s work together</h2>
        <p>I’m looking for senior front-end roles in Toronto.</p>
        <div className={styles.links}>
          <a className="button button-yellow" href={`mailto:${profile.email}`}>
            Email me
          </a>
          {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
          <a href={profile.github}>GitHub</a>
        </div>
      </div>
    </footer>
  );
}
