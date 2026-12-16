import { profile } from '@/content/site';
import TextLink from '@/components/ui/TextLink';
import styles from './Footer.module.css';

/** A quiet sign-off. Contact details live in the Contact section above. */
export default function Footer() {
  // Uses the year the site was built; every push to Vercel rebuilds it.
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p className={styles.signoff}>
        © {year} {profile.name}
      </p>
      <TextLink href="#top">Back to top ↑</TextLink>
    </footer>
  );
}
