import { useEffect, useRef } from 'react';
import './Hero.css';

/* ── Mandala background SVG ── */
function MandalaBg() {
  return (
    <svg className="hero__mandala" viewBox="0 0 700 700" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Concentric rings */}
      {[280, 240, 200, 160, 120, 80, 40].map((r, i) => (
        <circle key={r} cx="350" cy="350" r={r}
          fill="none" stroke="#D4AF37" strokeWidth="0.6"
          opacity={0.06 - i * 0.005}
        />
      ))}
      {/* 8 petal spokes */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * 22.5 * Math.PI) / 180;
        return (
          <line key={i}
            x1={350 + 40 * Math.cos(a)} y1={350 + 40 * Math.sin(a)}
            x2={350 + 280 * Math.cos(a)} y2={350 + 280 * Math.sin(a)}
            stroke="#D4AF37" strokeWidth="0.5" opacity="0.05"
          />
        );
      })}
      {/* Outer lotus petals */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * 22.5 * Math.PI) / 180;
        const cx = 350 + 220 * Math.cos(a);
        const cy = 350 + 220 * Math.sin(a);
        return (
          <ellipse key={i} cx={cx} cy={cy}
            rx="28" ry="10"
            fill="none" stroke="#D4AF37" strokeWidth="0.5" opacity="0.05"
            transform={`rotate(${i * 22.5 + 90}, ${cx}, ${cy})`}
          />
        );
      })}
      {/* Inner petals */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const cx = 350 + 110 * Math.cos(a);
        const cy = 350 + 110 * Math.sin(a);
        return (
          <ellipse key={i} cx={cx} cy={cy}
            rx="18" ry="7"
            fill="rgba(212,175,55,0.04)" stroke="#D4AF37" strokeWidth="0.4" opacity="0.08"
            transform={`rotate(${i * 30 + 90}, ${cx}, ${cy})`}
          />
        );
      })}
      {/* Centre */}
      <circle cx="350" cy="350" r="18" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.08" />
      <circle cx="350" cy="350" r="6" fill="rgba(212,175,55,0.1)" />
    </svg>
  );
}

/* ── Particle Canvas ── */
function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 25 : 55;
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      size: Math.random() * 1.8 + 0.4,
      speedY: Math.random() * 0.4 + 0.15,
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.4 + 0.2,
      color: Math.random() > 0.5 ? '#D4AF37' : '#FFF8DC',
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = p.size * 5;
        ctx.shadowColor = '#D4AF37';
        ctx.fill();
        p.y -= p.speedY; p.x += p.speedX;
        if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={ref} className="hero__canvas" aria-hidden="true" />;
}

/* ── Ornament Divider ── */
function OrnamentSVG() {
  return (
    <svg width="220" height="20" viewBox="0 0 220 20" className="hero__ornament-svg" aria-hidden="true">
      <line x1="0" y1="10" x2="85" y2="10" stroke="#D4AF37" strokeWidth="0.6" opacity="0.45" />
      <polygon points="92,10 98,5 104,10 98,15" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.7" />
      <circle cx="110" cy="10" r="4" fill="#D4AF37" opacity="0.85" />
      <polygon points="116,10 122,5 128,10 122,15" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.7" />
      <line x1="135" y1="10" x2="220" y2="10" stroke="#D4AF37" strokeWidth="0.6" opacity="0.45" />
    </svg>
  );
}

/* ── Stats counter ── */
function useCounterObserver() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-count-target]');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.getAttribute('data-count-target'));
        const suffix = el.getAttribute('data-count-suffix') || '';
        const dur = 1800;
        const step = target / (dur / 16);
        let cur = 0;
        const tick = () => {
          cur = Math.min(cur + step, target);
          el.textContent = Math.floor(cur) + suffix;
          if (cur < target) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function Hero() {
  useCounterObserver();

  return (
    <section id="home" className="hero" aria-label="Hero">
      <ParticleCanvas />
      <MandalaBg />

      {/* Light leak orbs */}
      <div className="hero__orb hero__orb-l" aria-hidden="true" />
      <div className="hero__orb hero__orb-r" aria-hidden="true" />

      {/* Content */}
      <div className="hero__content">
        <div className="anim-hero-1">
          <OrnamentSVG />
        </div>

        <p className="hero__eyebrow anim-hero-1">Elevating Every Occasion</p>

        <h1 className="hero__title anim-hero-2">
          Where Dreams<br />Meet Elegance
        </h1>

        <div className="anim-hero-3">
          <OrnamentSVG />
        </div>

        <p className="hero__kannada anim-hero-3" lang="kn">
          ಸಂದರ್ಭ ನಿಮ್ಮದು, ಯೋಜನೆ ಮತ್ತು ಕಾರ್ಯಗತಗೊಳಿಸುವಿಕೆ ನಮ್ಮದು
        </p>

        <p className="hero__subtext anim-hero-4">
          ✦ From Idea to Execution &nbsp;·&nbsp; Making Every Event Grand &nbsp;·&nbsp; All Events Pro
        </p>

        <div className="hero__ctas anim-hero-5">
          <a href="#contact" className="btn-primary"
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Book Free Consultation
          </a>
          <a href="#services" className="btn-outline"
            onClick={e => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }}>
            View Services ↓
          </a>
        </div>


      </div>

      {/* Stats strip */}
      <div className="hero__stats" aria-label="Company highlights">
        <div className="hero__stats-inner no-scrollbar">
          {[
            { count: 50, suffix: '+', label: 'Events Executed' },
            { text: 'All Over Karnataka', label: 'Our Reach' },
            { text: 'Every Occasion', label: 'We Handle' },
            { text: 'Every Budget', label: 'Welcome' },
          ].map((s, i) => (
            <div className="hero__stat" key={i}>
              <span className="hero__stat-icon">✦</span>
              <span className="hero__stat-val">
                {s.count !== undefined
                  ? <span data-count-target={s.count} data-count-suffix={s.suffix}>0{s.suffix}</span>
                  : s.text}
              </span>
              <span className="hero__stat-lbl">{s.label}</span>
              {i < 3 && <span className="hero__stat-sep" aria-hidden="true">│</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
