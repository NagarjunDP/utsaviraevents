import { useRef, useState, useEffect } from 'react';
import { Instagram } from 'lucide-react';
import './Founder.css';

/* Photo panel with decorative gold frame */
// function FounderArtPanel() {
//   return (
//     <div className="founder-panel" aria-label="HG — Hoysala Gowda, Founder of Utsavira Events">
//       {/* Founder photo */}
//       <img
//         src="/f.png"
//         alt="Hoysala Gowda — Founder, Utsavira Events"
//         className="founder-panel__photo"
//       />

//       {/* Decorative SVG overlay */}
//       <svg className="founder-panel__svg" viewBox="0 0 340 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
//         {[[20, 20], [320, 20], [20, 400], [320, 400]].map(([x, y], i) => (
//           <g key={i}>
//             <circle cx={x} cy={y} r="3" fill="none" stroke="#D4AF37" strokeWidth="0.7" opacity="0.4"/>
//             <circle cx={x} cy={y} r="1" fill="#D4AF37" opacity="0.6"/>
//           </g>
//         ))}
//         <line x1="40" y1="52" x2="300" y2="52" stroke="#D4AF37" strokeWidth="0.5" opacity="0.25"/>
//         <line x1="40" y1="368" x2="300" y2="368" stroke="#D4AF37" strokeWidth="0.5" opacity="0.25"/>
//       </svg>

//       {/* Label at bottom */}
//       <div className="founder-panel__rule" aria-hidden="true" />
//       <div className="founder-panel__label">Founder</div>

//       {/* Bottom gradient line */}
//       <div className="founder-panel__footer-line" aria-hidden="true" />
//     </div>
//   );
// }

// export default function Founder() {
//   const ref = useRef(null);
//   const [vis, setVis] = useState(false);
//   useEffect(() => {
//     const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.15 });
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, []);

//   return (
//     <section id="about" className="section founder-section" aria-labelledby="founder-name">
//       <div className="container">
//         <div ref={ref} className={`founder__grid ${vis ? 'founder__grid--vis' : ''}`}>

//           {/* Left — CSS art panel */}
//           <div className="founder__art reveal reveal-left" style={vis ? { opacity: 1, transform: 'none' } : {}}>
//             <FounderArtPanel />
//           </div>

//           {/* Right — Content */}
//           <div className="founder__content reveal reveal-right" style={vis ? { opacity: 1, transform: 'none', transitionDelay: '0.15s' } : {}}>
//             <p className="section-label">Meet Our Founder</p>
//             <h2 className="section-title" id="founder-name">Hoysala Gowda</h2>
//             <p className="founder__role">Founder, Utsavira Events</p>
//             <div className="gold-rule" />

//             <blockquote className="founder__quote">
//               <span className="founder__quote-mark">"</span>
//               At Utsavira Events, we don't just plan events — we create timeless experiences that leave lasting impressions.
//             </blockquote>

//             <div className="founder__story">
//               <p>
//                 Founded with one vision — to deliver world-class event management across Karnataka.
//                 Hoysala Gowda brings a modern, client-first approach built on reliability, creativity, and flawless execution.
//               </p>
//               <p>
//                 From intimate ceremonies to grand corporate galas, every event is personally overseen.
//                 His philosophy: <em>your occasion is your story</em> — and it deserves to be told beautifully.
//               </p>
//             </div>

//             <div className="founder__signature">Hoysala Gowda</div>

//             <div className="founder__social">
//               <a href="https://www.instagram.com/utsaviraevents" target="_blank" rel="noopener noreferrer"
//                 className="founder__insta" aria-label="Instagram @utsaviraevents">
//                 <Instagram size={18} />
//                 @utsaviraevents
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
