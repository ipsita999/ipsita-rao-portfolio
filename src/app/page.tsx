import Backdrop from '@/components/background/Backdrop';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Contact from '@/components/home/Contact';
import Hero from '@/components/home/Hero';
import Projects from '@/components/home/Projects';
import styles from './page.module.css';

/**
 * The home page. It's the only page on the site.
 *
 * Layers, back to front: the grid background (on .page itself), the
 * decorative Backdrop, then the content sections.
 */
export default function Home() {
  return (
    <div className={styles.page}>
      <Backdrop />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
