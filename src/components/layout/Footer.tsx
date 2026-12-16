import { profile } from '@/content/site';
import TextLink from '@/components/ui/TextLink';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <p className={styles.title}>
        Let&apos;s work <em>together.</em>
      </p>
      <div className={styles.links}>
        <TextLink href={`mailto:${profile.email}`}>Email</TextLink>
        <TextLink href={profile.linkedinUrl}>LinkedIn</TextLink>
        <TextLink href={profile.githubUrl}>GitHub</TextLink>
      </div>
    </footer>
  );
}
