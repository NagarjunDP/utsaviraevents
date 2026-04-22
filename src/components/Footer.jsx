import { Instagram } from 'lucide-react';
import './Footer.css';

const serviceLinks = ['Weddings', 'Corporate Events', 'DJ Events', 'Birthdays', 'College Events', 'VIP Experiences', 'Custom Events'];

function WASvg() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12.003 0C5.373 0 0 5.373 0 12.003c0 2.116.55 4.096 1.512 5.814L0 24l6.335-1.648C8.059 23.434 9.987 24 12.003 24 18.627 24 24 18.627 24 12.003 24 5.373 18.627 0 12.003 0zm0 21.818c-1.874 0-3.637-.505-5.155-1.385l-.366-.222-3.76.977.998-3.658-.24-.376A9.79 9.79 0 012.182 12.003C2.182 6.557 6.557 2.182 12.003 2.182c5.444 0 9.818 4.375 9.818 9.821 0 5.446-4.374 9.815-9.818 9.815z"/>
    </svg>
  );
}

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
                <a href="https://wa.me/919535484148" target="_blank" rel="noopener noreferrer"
                  className="footer__social" aria-label="WhatsApp">
                  <WASvg />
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
                <a href="tel:+919535484148" className="footer__contact-row footer__link">+91 9535484148</a>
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
