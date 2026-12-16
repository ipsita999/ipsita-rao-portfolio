import styles from './TextLink.module.css';

type TextLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

/**
 * A text link with an underline that draws in on hover.
 *
 * Links to other websites open in a new tab. rel="noopener noreferrer"
 * stops the new tab from getting access to this page, which is the
 * standard safe default for target="_blank".
 */
export default function TextLink({ href, className = '', children, ...rest }: TextLinkProps) {
  const isExternal = href.startsWith('http');

  return (
    <a
      href={href}
      className={`${styles.link} ${className}`}
      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      {...rest}
    >
      {children}
    </a>
  );
}
