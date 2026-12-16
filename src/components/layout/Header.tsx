import { profile } from '@/content/site';
import TextLink from '@/components/ui/TextLink';
import StickyHeader from './StickyHeader';
import ThemeToggle from './ThemeToggle';
import styles from './Header.module.css';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  return (
    <StickyHeader>
      <div className={styles.inner}>
        <a href="#top" className={styles.logo}>
          {profile.name}
          <span className={styles.dot}>.</span>
        </a>

        <nav aria-label="Main" className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <TextLink key={link.href} href={link.href}>
              {link.label}
            </TextLink>
          ))}
          <a
            href={profile.resumeUrl}
            className={styles.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume ↗
          </a>
          <ThemeToggle className={styles.toggle} />
        </nav>
      </div>
    </StickyHeader>
  );
}
