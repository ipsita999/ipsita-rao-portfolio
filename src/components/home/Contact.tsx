import { contact, profile } from '@/content/site';
import { tileClass } from '@/components/ui/Tile';
import Label from '@/components/ui/Label';
import CopyEmailButton from './CopyEmailButton';
import styles from './Contact.module.css';

const LINKS = [
  { label: 'LinkedIn', href: profile.linkedinUrl },
  { label: 'GitHub', href: profile.githubUrl },
  { label: 'Resume', href: profile.resumeUrl },
];

/** Where "Contact" in the nav lands: email first, then the other ways to find me. */
export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className={tileClass({ highlight: true, className: `${styles.panel} reveal` })}>
        <div>
          <Label className={styles.label}>{contact.label}</Label>
          <h2 id="contact-heading" className={styles.heading}>
            {contact.heading}
          </h2>
          <p className={styles.text}>{contact.text}</p>
        </div>

        <div className={styles.actions}>
          {/* Email: the address is visible (some visitors don't use a mail app),
              with a button to open their mail app and one to copy it. */}
          <p className={styles.email}>{profile.email}</p>
          <div className={styles.emailButtons}>
            <a href={`mailto:${profile.email}`} className={styles.primaryButton}>
              Email me
            </a>
            <CopyEmailButton email={profile.email} className={styles.secondaryButton} />
          </div>

          <ul className={styles.links}>
            {LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
