import { contact, profile, type AccentColor } from '@/content/site';
import Label from '@/components/ui/Label';
import TextLink from '@/components/ui/TextLink';
import ContactForm from './ContactForm';
import CopyEmailButton from './CopyEmailButton';
import styles from './Contact.module.css';

const LINKS: { label: string; href: string; color: AccentColor }[] = [
  { label: 'Connect on LinkedIn ↗', href: profile.linkedinUrl, color: 'accent2' },
  { label: 'GitHub ↗', href: profile.githubUrl, color: 'accent3' },
  { label: 'Resume ↗', href: profile.resumeUrl, color: 'accent4' },
];

/**
 * Where "Contact" in the nav lands. Sits directly on the page background:
 * ways to reach me on the left, a message form on the right.
 */
export default function Contact() {
  return (
    <section id="contact" className={`${styles.section} reveal`} aria-labelledby="contact-heading">
      <div>
        <Label variant="eyebrow">{contact.label}</Label>
        <h2 id="contact-heading" className={styles.heading}>
          {contact.heading} <em>{contact.headingEmphasis}</em>
        </h2>
        <p className={styles.text}>{contact.text}</p>

        <ul className={styles.links}>
          <li>
            <span className={styles.dot} style={{ background: 'var(--accent1)' }} />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyEmailButton email={profile.email} />
          </li>
          {LINKS.map((link) => (
            <li key={link.href}>
              <span className={styles.dot} style={{ background: `var(--${link.color})` }} />
              <TextLink href={link.href}>{link.label}</TextLink>
            </li>
          ))}
        </ul>
      </div>

      <ContactForm />
    </section>
  );
}
