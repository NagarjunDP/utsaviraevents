import { useRef, useState, useEffect } from 'react';
import { MessageSquare, Palette, Users, Zap, Heart } from 'lucide-react';
import './Process.css';

const steps = [
  { icon: MessageSquare, num: '01', title: 'Consultation & Planning', desc: 'We listen deeply to understand your vision, budget, and dreams for the perfect event.' },
  { icon: Palette,       num: '02', title: 'Concept & Design',       desc: 'Custom theme, mood board, layout design, and detailed budget plan tailored for you.' },
  { icon: Users,         num: '03', title: 'Vendor Coordination',    desc: 'Best-in-class vendor sourcing — AV, catering, décor, photography, entertainment.' },
  { icon: Zap,           num: '04', title: 'Day-Of Execution',       desc: 'Dedicated on-site team. Zero stress for you. Every detail handled flawlessly.' },
  { icon: Heart,         num: '05', title: 'After-Care',             desc: 'Post-event support, memory keepsakes, and a lasting relationship built on trust.' },
];

export default function Process() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="process" className="section process-section">
      <div className="gold-hr" style={{ marginBottom: 0 }} />
      <div className="container">
        <div className="process__header reveal" style={vis ? { opacity: 1, transform: 'none' } : {}}>
          <p className="section-label section-label--center">How We Work</p>
          <h2 className="section-title section-title--center">From Idea to</h2>
          <div className="section-title-gold section-title-gold--center">Execution</div>
          <p className="section-desc section-desc--center">
            Five carefully crafted stages — designed to make your event flawless from first conversation to final farewell.
          </p>
        </div>

        {/* Desktop: horizontal flow */}
        <div ref={ref} className={`process__flow ${vis ? 'process__flow--vis' : ''}`}>
          {steps.map((step, i) => (
            <div key={step.num} className="process__step-wrap">
              <div className="process__step reveal" style={vis ? { opacity: 1, transform: 'none', transitionDelay: `${i * 0.12}s` } : {}}>
                <div className="step-circle">
                  <step.icon size={22} color="var(--gold-400)" strokeWidth={1.5} />
                  <span className="process__step-num">{step.num}</span>
                </div>
                <h4 className="process__step-title">{step.title}</h4>
                <p className="process__step-desc">{step.desc}</p>
              </div>
              {/* Connector */}
              {i < steps.length - 1 && (
                <div className="process__connector" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* Mobile: vertical timeline */}
        <div className={`process__timeline ${vis ? 'process__timeline--vis' : ''}`}>
          {steps.map((step, i) => (
            <div key={step.num} className="timeline__item reveal" style={vis ? { opacity: 1, transform: 'none', transitionDelay: `${i * 0.1}s` } : {}}>
              <div className="timeline__left">
                <div className="step-circle" style={{ width: 52, height: 52 }}>
                  <step.icon size={20} color="var(--gold-400)" strokeWidth={1.5} />
                </div>
                {i < steps.length - 1 && <div className="timeline__line" aria-hidden="true" />}
              </div>
              <div className="timeline__content">
                <span className="timeline__num">{step.num}</span>
                <h4 className="process__step-title">{step.title}</h4>
                <p className="process__step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="gold-hr" style={{ marginTop: 0 }} />
    </section>
  );
}
