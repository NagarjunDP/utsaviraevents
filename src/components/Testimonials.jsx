import { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  { quote: 'Utsavira made our wedding absolutely magical. Every detail was perfect, from the elegant décor to the flawless coordination. Truly a dream come true!', name: 'Newlywed Couple', role: 'Bangalore Wedding' },
  { quote: 'Our corporate gala was executed with such professionalism and creativity. The team exceeded all expectations. Highly recommend for any luxury event!', name: 'Corporate Client', role: 'Tech Summit, Bangalore' },
  { quote: 'From concept to execution, Utsavira delivered an unforgettable birthday celebration. Their attention to detail and creativity is unmatched!', name: 'Birthday Celebrant', role: 'Karnataka' },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);
  const timer = useRef(null);
  const sectionRef = useRef(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.2 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const go = (next) => {
    setFading(true);
    setTimeout(() => { setIdx(next); setFading(false); }, 600);
  };

  useEffect(() => {
    timer.current = setInterval(() => go((idx + 1) % testimonials.length), 5000);
    return () => clearInterval(timer.current);
  }, [idx]);

  const t = testimonials[idx];

  return (
    <section className="section testimonials-section" aria-label="Client testimonials">
      <div className="container">
        <div ref={sectionRef} className={`testimonials__header reveal ${vis ? 'revealed' : ''}`}>
          <p className="section-label section-label--center">Testimonials</p>
          <h2 className="section-title section-title--center">What Our Clients Say</h2>
          <div className="stars" style={{ justifyContent: 'center', display: 'flex', fontSize: '1.4rem', marginTop: 8 }} aria-label="5 stars">
            ★★★★★
          </div>
        </div>

        <div className={`testimonial-card reveal ${vis ? 'revealed' : ''} ${fading ? 'testimonial-card--out' : 'testimonial-card--in'}`}
          aria-live="polite" aria-atomic="true">
          <div className="testimonial-card__quote" aria-hidden="true">"</div>
          <blockquote className="testimonial-card__text">{t.quote}</blockquote>
          <div className="stars" style={{ justifyContent: 'flex-start' }} aria-label="5 stars">★★★★★</div>
          <div className="testimonial-card__author">
            <span className="testimonial-card__name">— {t.name}</span>
            <span className="testimonial-card__role">{t.role}</span>
          </div>
        </div>

        {/* Dots */}
        <div className="testimonials__dots" role="tablist" aria-label="Testimonial navigation">
          {testimonials.map((_, i) => (
            <button
              key={i} role="tab"
              aria-selected={i === idx}
              aria-label={`Testimonial ${i + 1}`}
              className={`testi-dot ${i === idx ? 'testi-dot--active' : ''}`}
              onClick={() => { clearInterval(timer.current); go(i); }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
