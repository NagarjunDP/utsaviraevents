import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/Marquee';
import Services from './components/Services';
import Process from './components/Process';
import Numbers from './components/Numbers';
import Coverage from './components/Coverage';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/globals.css';
import './styles/animations.css';

/* ── Scroll progress bar ── */
function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;
    bar.style.width = '0%';
    bar.style.opacity = '0';
    bar.style.boxShadow = 'none';
    const onScroll = () => {
      if (window.scrollY <= 5) {
        bar.style.width = '0%';
        bar.style.opacity = '0';
        bar.style.boxShadow = 'none';
        return;
      }
      bar.style.opacity = '1';
      bar.style.boxShadow = '0 0 8px rgba(212,175,55,0.7)';
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      bar.style.width = Math.min(pct, 100) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div id="progress-bar" aria-hidden="true" />;
}

/* ── Custom cursor (desktop only) ── */
function CustomCursor() {
  useEffect(() => {
    if (window.innerWidth < 768) return;
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;
    let mx = 0, my = 0, rx = 0, ry = 0, raf;

    document.body.style.cursor = 'none';

    const move = e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    };
    const over = e => {
      const el = e.target?.closest('a, button, [role="tab"]');
      ring.style.width = el ? '50px' : '32px';
      ring.style.height = el ? '50px' : '32px';
      ring.style.borderColor = el ? 'rgba(212,175,55,0.8)' : 'rgba(212,175,55,0.4)';
    };
    const animRing = () => {
      rx += (mx - rx) * 0.11; ry += (my - ry) * 0.11;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      raf = requestAnimationFrame(animRing);
    };

    document.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', over, { passive: true });
    raf = requestAnimationFrame(animRing);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      cancelAnimationFrame(raf);
      document.body.style.cursor = 'auto';
    };
  }, []);
  return (
    <>
      <div id="cursor-dot" className="cursor-dot" aria-hidden="true" />
      <div id="cursor-ring" className="cursor-ring" aria-hidden="true" />
    </>
  );
}

/* ── Scroll reveal observer ── */
function ScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('revealed');
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return null;
}

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <ScrollProgress />
      <CustomCursor />
      <ScrollReveal />
      <Navbar />

      <main id="main-content">
        <Hero />
        <MarqueeTicker />
        <Services />
        <Process />
        <Numbers />
        <Coverage />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
