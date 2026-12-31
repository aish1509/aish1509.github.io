import { profile } from '../data/profile';
import styles from './Header.module.css';

interface HeaderProps {
  links: { label: string; href: string }[];
}

export function Header({ links }: HeaderProps) {
  return (
    <header className={`container ${styles.header}`}>
      <a className={styles.name} href="/">
        {profile.name}
      </a>
      <nav className={styles.nav} aria-label="Main">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        {profile.resume && (
          <a className={styles.resume} href={profile.resume}>
            Download resume
          </a>
        )}
      </nav>
    </header>
  );
}
