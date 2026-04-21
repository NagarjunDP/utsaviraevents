import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-grandeur">
      <div className="container">
        {/* THE BRAND FINALE — ULTRA LOGO */}
        <div className="footer-hero">
          <img src="/logo-v2.png" alt="Vadhaiyaan" className="footer-logo-massive" />
          <div className="footer-tagline-wrap">
            <span className="eyebrow-gold">ESTABLISHED IN EXCELLENCE</span>
            <h2 className="footer-statement">
              Making your <span className="italic">most beautiful</span> moments last forever.
            </h2>
          </div>
        </div>

        {/* EDITORIAL GRID */}
        <div className="footer-main-grid">
          <div className="footer-navigation">
            <span className="footer-label">EXPLORE</span>
            <div className="nav-links-grid">
              <Link to="/" className="f-link">Home</Link>
              <Link to="/about" className="f-link">About</Link>
              <Link to="/services" className="f-link">Services</Link>
              <Link to="/contact" className="f-link">Contact</Link>
            </div>
          </div>

          <div className="footer-contact">
            <span className="footer-label">GET IN TOUCH</span>
            <div className="contact-details">
              <a href="mailto:vadhaiyaanji@gmail.com" className="contact-link-gold">
                vadhaiyaanji@gmail.com
              </a>

              <div className="phone-stack">
                <a href="tel:+919811567604" className="contact-link-gold">
                  +91 9811567604
                </a>
                <a href="tel:+919873222132" className="contact-link-gold">
                  +91 9873222132
                </a>
                {/* <a href="tel:+918860070061" className="contact-link-gold">+91 8860070061</a> */}
              </div>

              <p className="location-text">vadhaiyaan.in</p>
            </div>
          </div>

          <div className="footer-social">
            <span className="footer-label">SOCIAL</span>
            <div className="social-stack">
              <a 
                href="https://instagram.com/vadhaiyaan" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-item"
              >
                <Instagram size={18} /> <span>Instagram</span>
              </a>

              <a 
                href="https://youtube.com/@vadhaiyaanji125?si=QdvIIXia9fw4TNHh" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-item"
              >
                <Youtube size={18} /> <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM LEGAL STRIP */}
        <div className="footer-legal">
          <div className="legal-left">
            © {currentYear} VADHAIYAAN · ALL RIGHTS RESERVED
          </div>
          <div className="legal-right">
            <span className="legal-link">PRIVACY POLICY</span>
            <span className="legal-link">TERMS OF SERVICE</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-grandeur {
          background-color: var(--color-primary);
          color: #FFFFFF;
          padding: 100px 0 50px;
          overflow: hidden;
          position: relative;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .footer-hero {
          text-align: center;
          margin-bottom: 80px;
        }

        .footer-logo-massive {
          height: 140px;
          width: auto;
          filter: brightness(0) invert(1);
          opacity: 0.98;
          display: block;
          margin: 0 auto 35px;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .footer-tagline-wrap {
          position: relative;
          z-index: 1;
        }

        .eyebrow-gold {
          font-family: var(--font-ui);
          font-size: 11px;
          letter-spacing: 0.5em;
          color: var(--color-secondary);
          display: block;
          margin-bottom: 15px;
          text-transform: uppercase;
          font-weight: 500;
        }

        .footer-statement {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4.5vw, 3rem);
          font-weight: 300;
          line-height: 1.1;
          max-width: 850px;
          margin: 0 auto;
          letter-spacing: 0.02em;
        }

        .italic {
          font-style: italic;
          color: var(--color-secondary);
        }

        .footer-main-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr 1fr;
          gap: 80px;
          padding-top: 80px;
          padding-bottom: 80px;
          border-top: 1px solid rgba(212, 175, 55, 0.15);
          border-bottom: 1px solid rgba(212, 175, 55, 0.15);
          margin-bottom: 50px;
        }

        .footer-label {
          font-family: var(--font-ui);
          font-size: 11px;
          letter-spacing: 0.4em;
          color: rgba(255, 255, 255, 0.5);
          display: block;
          margin-bottom: 35px;
          text-transform: uppercase;
          font-weight: 500;
        }

        .nav-links-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 18px;
        }

        .f-link {
          font-family: var(--font-ui);
          font-size: 14px;
          letter-spacing: 0.15em;
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          text-transform: uppercase;
          font-weight: 500;
        }

        .f-link:hover {
          color: var(--color-secondary);
          transform: translateX(8px);
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .phone-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .contact-link-gold {
          font-family: var(--font-title);
          font-size: 22px;
          color: #FFFFFF;
          text-decoration: none;
          transition: color 0.4s ease, transform 0.4s ease;
          display: inline-block;
          font-weight: 500;
        }

        .contact-link-gold:hover {
          color: var(--color-secondary);
          transform: translateY(-2px);
        }

        .location-text {
          font-family: var(--font-ui);
          font-size: 17px;
          color: rgba(255, 255, 255, 0.7);
          letter-spacing: 0.08em;
          font-weight: 300;
        }

        .social-stack {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .social-item {
          display: flex;
          align-items: center;
          gap: 18px;
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          font-family: var(--font-ui);
          font-size: 14px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          font-weight: 500;
        }

        .social-item:hover {
          color: var(--color-secondary);
          transform: translateX(8px);
        }

        .footer-legal {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: var(--font-ui);
          font-size: 12px;
          letter-spacing: 0.15em;
          color: rgba(255, 255, 255, 0.45);
        }

        .legal-right {
          display: flex;
          gap: 30px;
        }

        .legal-link {
          cursor: pointer;
          transition: color 0.4s ease;
        }

        .legal-link:hover {
          color: #FFFFFF;
        }

        @media (max-width: 992px) {
          .footer-main-grid {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 50px;
          }

          .contact-details,
          .social-stack,
          .phone-stack {
            align-items: center;
          }

          .footer-navigation {
            display: none;
          }

          .social-item {
            justify-content: center;
          }

          .footer-legal {
            flex-direction: column;
            gap: 20px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
