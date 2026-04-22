import { useRef, useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import GoldKarnatakaMap from './GoldKarnatakaMap';
import './Coverage.css';

const cities = [
  { name: 'Bangalore (HQ)',  desc: 'Corporate events, grand weddings, DJ nights & more' },
  { name: 'Mysuru',          desc: 'Royal palace weddings, cultural celebrations' },
  { name: 'Mangaluru',       desc: 'Coastal celebrations, corporate retreats' },
  { name: 'Hubli-Dharwad',   desc: 'North Karnataka events & weddings' },
  { name: 'Belagavi',        desc: 'Border city corporate & social events' },
  { name: 'Tumakuru',        desc: 'Weddings, DJ events, college fests' },
  { name: 'Hassan',           desc: 'Heritage-backdrop weddings & celebrations' },
  { name: 'Shivamogga',      desc: 'Cultural events, private parties' },
  { name: '+ All Districts', desc: 'We travel all over Karnataka for your magic moment' },
];

export default function Coverage() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="gallery" className="section coverage-section">
      <div className="container">
        <div ref={ref} className={`coverage__inner ${vis ? 'coverage__inner--vis' : ''}`}>
          {/* Map */}
          <div className="coverage__map reveal reveal-left" style={vis ? { opacity: 1, transform: 'none' } : {}}>
            <div className="map-heading">
              <p className="section-label">Our Reach</p>
              <h2 className="section-title">We Celebrate<br />Across Karnataka</h2>
              <p className="section-desc" style={{ marginTop: 12 }}>
                From Bangalore's corporate corridors to the cultural heartlands — world-class event
                management delivered to your doorstep.
              </p>
            </div>
            <div className="map-art">
              <GoldKarnatakaMap />
            </div>
          </div>

          {/* City list */}
          <div className="coverage__cities reveal reveal-right" style={vis ? { opacity: 1, transform: 'none', transitionDelay: '0.15s' } : {}}>
            {cities.map((c, i) => (
              <div key={c.name} className="city-row" style={{ transitionDelay: vis ? `${i * 0.06}s` : '0s' }}>
                <MapPin size={16} color="var(--gold-400)" strokeWidth={1.5} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <span className="city-row__name">{c.name}</span>
                  <span className="city-row__desc">{c.desc}</span>
                </div>
              </div>
            ))}
            <a href="#contact" className="coverage__cta"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Planning outside Bangalore? We travel for you →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
