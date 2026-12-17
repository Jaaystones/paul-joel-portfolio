import Navigation from '@/components/Navigation';
import PortraitStage from '@/components/PortraitStage';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';

/**
 * Layout: the portrait stage is sticky and fills the viewport; <main> is
 * pulled up over it by one viewport height so every section scrolls across
 * the same fixed photo. No ancestor may set `overflow: hidden`, or the
 * sticky stage stops working.
 */
const Index = () => (
  <div className="relative bg-paper text-ink">
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink"
    >
      Skip to main content
    </a>
    <Navigation />
    <PortraitStage />
    <main id="main-content" tabIndex={-1} className="relative z-10 -mt-[100dvh] focus:outline-none">
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
    </main>
  </div>
);

export default Index;
