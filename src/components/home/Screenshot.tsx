import Image from 'next/image';
import type { ProjectImage } from '@/content/site';
import styles from './Screenshot.module.css';

type ScreenshotProps = {
  image: ProjectImage;
  /** Tells the browser how wide the image will display, so it downloads the right size. */
  sizes: string;
  className?: string;
};

/**
 * A project screenshot in a 16:10 window.
 * - desktop: the image fills the window, cropped from the top-left.
 * - phone: the whole screen is shown inside a phone outline on a soft backdrop.
 *
 * next/image serves a resized, modern-format copy (like WebP) instead of
 * the full-size JPEG.
 */
export default function Screenshot({ image, sizes, className = '' }: ScreenshotProps) {
  if (image.frame === 'phone') {
    return (
      <div className={`${styles.window} ${styles.phone} ${className}`}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="240px"
          className={styles.phoneScreen}
        />
      </div>
    );
  }

  return (
    <div className={`${styles.window} ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className={styles.desktopScreen} />
    </div>
  );
}
