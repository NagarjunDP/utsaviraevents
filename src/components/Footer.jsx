import { Instagram } from 'lucide-react';
import './Footer.css';

const serviceLinks = ['Weddings', 'Corporate Events', 'DJ Events', 'Birthdays', 'College Events', 'VIP Experiences', 'Custom Events'];

export default function Footer() {
  const year = new Date().getFullYear();
  const go = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer" role="contentinfo">
      <div className="gold-hr" />

      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">

            {/* Col 1: Brand */}
            <div className="footer__brand">
              <a href="#home" className="footer__logo" onClick={e => { e.preventDefault(); go('#home'); }} aria-label="Utsavira Events home">
                <img src="/logo.png" alt="Utsavira Events" width="220" height="88" className="footer__logo-img" />
              </a>
              <p className="footer__tagline">Where Dreams Meet Elegance</p>
              <p className="footer__kannada" lang="kn">ಸಂದರ್ಭ ನಿಮ್ಮದು, ಯೋಜನೆ ಮತ್ತು<br />ಕಾರ್ಯಗತಗೊಳಿಸುವಿಕೆ ನಮ್ಮದು</p>
              <div className="footer__socials">
                <a href="https://www.instagram.com/utsaviraevents" target="_blank" rel="noopener noreferrer"
                  className="footer__social" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
              </div>
              <p className="footer__location">Bangalore · Karnataka · India</p>
            </div>

            {/* Col 2: Services */}
            <div className="footer__col">
              <h4 className="footer__col-heading">Services</h4>
              <ul>
                {serviceLinks.map(s => (
                  <li key={s}>
                    <a href="#services" className="footer__link"
                      onClick={e => { e.preventDefault(); go('#services'); }}>
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Contact */}
            <div className="footer__col">
              <h4 className="footer__col-heading">Contact</h4>
              <div className="footer__contact">
                <a href="mailto:utsaviraevents@gmail.com" className="footer__contact-row footer__link">utsaviraevents@gmail.com</a>
                <div className="footer__contact-row footer__contact-addr">
                  99, 4th Main, Ravindra Nagar,<br />Dasarahalli, Bangalore – 560057
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="gold-hr" />
      <div className="footer__bottom">
        <div className="container">
          <p>© {year} Utsavira Events · Crafted with ❤️ in Bangalore, Karnataka · All rights reserved.</p>
          <p className="footer__credit">
            Built by{' '}
            <a href="https://webibi.tech" target="_blank" rel="noopener noreferrer" className="footer__credit-link">
              webibi.tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
