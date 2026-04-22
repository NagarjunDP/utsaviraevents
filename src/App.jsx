import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/Marquee';
import Services from './components/Services';
import Process from './components/Process';
import Numbers from './components/Numbers';
import Founder from './components/Founder';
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

/* ── Phone Call FAB ── */
function PhoneCallFAB() {
  return (
    <a
      href="tel:+919535484148"
      className="phone-fab"
      aria-label="Call us"
      title="Call +91 9535484148"
    >
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.01-.24c1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.07 21 3 13.93 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.1.31.03.66-.25.92l-2.2 2.3z" />
      </svg>
    </a>
  );
}

/* ── WhatsApp FAB ── */
function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/919535484148"
      className="whatsapp-fab"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12.003 0C5.373 0 0 5.373 0 12.003c0 2.116.55 4.096 1.512 5.814L0 24l6.335-1.648C8.059 23.434 9.987 24 12.003 24 18.627 24 24 18.627 24 12.003 24 5.373 18.627 0 12.003 0zm0 21.818c-1.874 0-3.637-.505-5.155-1.385l-.366-.222-3.76.977.998-3.658-.24-.376A9.79 9.79 0 012.182 12.003C2.182 6.557 6.557 2.182 12.003 2.182c5.444 0 9.818 4.375 9.818 9.821 0 5.446-4.374 9.815-9.818 9.815z" />
      </svg>
    </a>
  );
}

/* ── FAB Stack (Phone + WhatsApp) ── */
function FABStack() {
  return (
    <div className="fab-stack">
      <PhoneCallFAB />
      <WhatsAppFAB />
    </div>
  );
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
        <Founder />
        <Coverage />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <FABStack />
    </>
  );
}
