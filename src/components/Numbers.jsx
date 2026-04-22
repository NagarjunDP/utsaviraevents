import { useRef, useState, useEffect } from 'react';
import './Numbers.css';

const stats = [
  { value: '50+',          label: 'Events Executed',      sub: 'And counting' },
  { value: '100%',         label: 'Satisfaction Guaranteed', sub: 'Every single time' },
  { value: 'All Over',     label: 'Karnataka',            sub: '30+ districts served' },
  { value: 'Every',        label: 'Budget Welcome',       sub: 'From intimate to grand' },
];

export default function Numbers() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section numbers-section" id="numbers">
      <div className="container">
        <div ref={ref} className={`numbers__grid ${vis ? 'numbers__grid--vis' : ''}`}>
          {stats.map((s, i) => (
            <div key={i} className="numbers__card reveal" style={vis ? { opacity: 1, transform: 'none', transitionDelay: `${i * 0.12}s` } : {}}>
              <div className="numbers__accent" aria-hidden="true" />
              <div className="numbers__value">{s.value}</div>
              <div className="numbers__label">{s.label}</div>
              <div className="numbers__sub">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Gold blockquote */}
        <div className={`numbers__quote reveal ${vis ? 'revealed' : ''}`} style={{ transitionDelay: '0.5s' }}>
          <p className="numbers__quote-kn" lang="kn">
            "ಸಂದರ್ಭ ನಿಮ್ಮದು, ಯೋಜನೆ ಮತ್ತು ಕಾರ್ಯಗತಗೊಳಿಸುವಿಕೆ ನಮ್ಮದು"
          </p>
          <p className="numbers__quote-en">
            The occasion is yours. The planning and execution is ours. ✨
          </p>
        </div>
      </div>
    </section>
  );
}
