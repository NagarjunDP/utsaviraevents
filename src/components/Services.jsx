import { useState, useRef, useEffect } from 'react';
import { Music2, Wine, Star, GraduationCap, Cake, Sparkles } from 'lucide-react';
import './Services.css';

function OrnamentDivider() {
  return (
    <div className="ornament-divider">
      <svg width="400" height="20" viewBox="0 0 400 20" aria-hidden="true">
        <line x1="0" y1="10" x2="165" y2="10" stroke="#D4AF37" strokeWidth="0.5" opacity="0.4"/>
        <polygon points="175,10 182,5 189,10 182,15" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.7"/>
        <circle cx="200" cy="10" r="4" fill="#D4AF37" opacity="0.9"/>
        <polygon points="211,10 218,5 225,10 218,15" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.7"/>
        <line x1="235" y1="10" x2="400" y2="10" stroke="#D4AF37" strokeWidth="0.5" opacity="0.4"/>
      </svg>
    </div>
  );
}

/* ── Expandable accordion card ── */
function AccordionCard({ title, desc }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`accordion-card ${open ? 'accordion-card--open' : ''}`}>
      <button
        className="accordion-card__header"
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
      >
        <span className="accordion-card__title">{title}</span>
        <span className="accordion-card__icon" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="accordion-card__body">
          <p>{desc}</p>
        </div>
      )}
    </div>
  );
}

/* ── Feature service block ── */
function ServiceBlock({ num, title, tagline, tags, cards, reversed, bg }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className={`svc-block ${bg} ${vis ? 'svc-block--vis' : ''}`} ref={ref}>
      <div className={`container svc-block__inner ${reversed ? 'svc-block__inner--rev' : ''}`}>
        {/* Left / decorative side */}
        <div className="svc-block__deco">
          <div className="svc-block__num">{num}</div>
          <h3 className="svc-block__name">{title}</h3>
          <p className="svc-block__tagline">{tagline}</p>
          <div className="svc-block__tags">
            {tags.map(t => <span key={t} className="svc-tag">{t}</span>)}
          </div>
        </div>
        {/* Right / accordion side */}
        <div className="svc-block__cards">
          {cards.map(c => <AccordionCard key={c.title} {...c} />)}
        </div>
      </div>
    </div>
  );
}

/* ── Celebration card ── */
function CelebCard({ icon: Icon, title, tagline, bullets }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`celeb-card card-base reveal ${vis ? 'revealed' : ''}`}>
      <div className="celeb-card__icon-wrap" aria-hidden="true">
        <Icon size={32} color="var(--gold-400)" strokeWidth={1.4} />
      </div>
      <h4 className="celeb-card__title">{title}</h4>
      <p className="celeb-card__tagline">{tagline}</p>
      <ul className="celeb-card__bullets">
        {bullets.map(b => <li key={b}><span>✦</span>{b}</li>)}
      </ul>
      <a href="#contact" className="celeb-card__link"
        onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
        → Enquire
      </a>
    </div>
  );
}

const weddingCards = [
  { title: 'Intimate Ceremonies', desc: '50–100 guests. Curated venue, bespoke décor, personalised catering, and meticulous coordination that makes every small detail feel grand.' },
  { title: 'Traditional Weddings', desc: 'Multi-day ceremonies with elaborate mandap designs, cultural rituals, and flawless coordination honouring every tradition and custom.' },
  { title: 'Grand Celebrations', desc: '500+ guests. Luxury venues, designer décor, world-class entertainment, and white-glove hospitality for an unforgettable spectacle.' },
];
const corporateCards = [
  { title: 'Conferences & Summits', desc: 'World-class venue setup, professional AV production, speaker coordination, and seamless attendee management from registration to close.' },
  { title: 'Galas & Product Launches', desc: 'Immersive brand experiences, dramatic stage design, premium entertainment — events that make your brand story unforgettable.' },
  { title: 'Team Building Events', desc: 'Custom bonding experiences, adventure activities, and creative workshops that energize, unite, and inspire your team.' },
];
const celebCards = [
  { icon: Music2,       title: 'DJ Events',       tagline: 'Sound, Lights, Energy', bullets: ['Top-tier sound systems', 'Pro lighting rigs', 'Crowd-perfect DJs'] },
  { icon: Wine,         title: 'Private Parties',  tagline: 'Exclusive Gatherings',  bullets: ['Anniversaries & milestones', 'Bespoke themes', 'Intimate luxury'] },
  { icon: Star,         title: 'VIP Experiences',  tagline: 'Red Carpet Treatment',  bullets: ['Celebrity-style photography', 'Premium bottle service', 'Red carpet setup'] },
  { icon: GraduationCap,title: 'College Events',   tagline: 'Campus Celebrations',   bullets: ['Freshers & farewell nights', 'Cultural festivals', 'Alumni reunions'] },
  { icon: Cake,         title: 'Birthday Parties', tagline: 'Make It Unforgettable', bullets: ['Concept to execution', 'Personalised décor', 'Entertainment & catering'] },
  { icon: Sparkles,     title: 'Custom Events',    tagline: 'Your Vision, Our Magic', bullets: ['Baby showers & housewarmings', 'Brand activations', 'Intimate dinners'] },
];

export default function Services() {
  const headerRef = useRef(null);
  const [headerVis, setHeaderVis] = useState(false);
  const celebRef = useRef(null);
  const [celebVis, setCelebVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setHeaderVis(true); obs.disconnect(); } }, { threshold: 0.2 });
    if (headerRef.current) obs.observe(headerRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setCelebVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (celebRef.current) obs.observe(celebRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" className="section services-section">
      {/* Header */}
      <div className="container">
        <div ref={headerRef} className={`services__header reveal ${headerVis ? 'revealed' : ''}`}>
          <OrnamentDivider />
          <p className="section-label section-label--center">Our Services</p>
          <h2 className="section-title section-title--center">We Create Magic</h2>
          <div className="section-title-gold section-title-gold--center">For Every Occasion</div>
          <p className="section-desc section-desc--center">
            From intimate ceremonies to corporate spectacles — every event a masterpiece, every moment a memory.
          </p>
        </div>
      </div>

      <OrnamentDivider />

      {/* Block A: Weddings */}
      <ServiceBlock
        num="01" title="Weddings" tagline="Creating your perfect love story"
        tags={['50-100 Guests', '500+ Grand Scale', 'Multi-Day']}
        cards={weddingCards}
        bg="svc-block--wedding"
        reversed={false}
      />

      {/* Block B: Corporate */}
      <ServiceBlock
        num="02" title="Corporate Events" tagline="Elevating your brand presence"
        tags={['Conferences', 'Product Launches', 'Team Building']}
        cards={corporateCards}
        bg="svc-block--corporate"
        reversed={true}
      />

      {/* Block C: Celebrations */}
      <div className="svc-celeb-section">
        <div className="container">
          <div ref={celebRef} className={`svc-celeb__header reveal ${celebVis ? 'revealed' : ''}`}>
            <span className="svc-block__num svc-block__num--center">03</span>
            <h3 className="svc-block__name svc-block__name--center">Celebrations &amp; Entertainment</h3>
            <p className="svc-block__tagline svc-block__tagline--center">Because every occasion deserves excellence</p>
          </div>
          <div className="celeb-grid">
            {celebCards.map((c, i) => (
              <CelebCard key={c.title} {...c} style={{ transitionDelay: `${i * 0.08}s` }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
