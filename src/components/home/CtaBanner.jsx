import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CtaBanner = () => {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-content text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="cta-header">
              <h2 className="cta-title-minimal">Celebrate Freely While We Handle Everything</h2>
            </div>

            <p className="cta-subtext-minimal">From venue to the final farewell, Vadhaiyaan ensures every celebration becomes a timeless memory.</p>

            <div className="cta-actions-slim">
              <Link to="/contact" className="btn-vadhaiyaan-gold">
                <span className="btn-text">GET IN TOUCH</span>
                <div className="btn-glow" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .cta-banner {
          background: var(--maroon-gradient);
          padding: 140px 0;
          color: #FFFFFF;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .cta-header {
          margin-bottom: 40px;
        }

        .cta-title-minimal {
          font-family: var(--font-title);
          font-size: clamp(2.2rem, 5.5vw, 4rem);
          line-height: 1.1;
          font-weight: 600;
          color: #FFFFFF;
          max-width: 900px;
          margin: 0 auto;
          letter-spacing: 0.02em;
          text-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }

        .cta-subtext-minimal {
          font-family: var(--font-body);
          font-size: 20px;
          max-width: 650px;
          margin: 0 auto 50px;
          font-weight: 300;
          letter-spacing: 0.03em;
          opacity: 0.9;
          line-height: 1.8;
        }

        .btn-vadhaiyaan-gold {
          position: relative;
          text-decoration: none;
          padding: 22px 60px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--gold-gradient);
          border-radius: 4px;
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(198, 167, 94, 0.5);
        }

        .btn-text {
          color: #1A1A1A;
          font-family: var(--font-ui);
          font-size: 15px;
          letter-spacing: 0.25em;
          font-weight: 700;
          z-index: 2;
        }

        .btn-glow {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
          transition: 0.6s;
          z-index: 1;
        }

        .btn-vadhaiyaan-gold:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 20px 60px rgba(198, 167, 94, 0.7);
        }

        .btn-vadhaiyaan-gold:hover .btn-glow {
          left: 100%;
        }

        @media (max-width: 768px) {
          .cta-banner {
            padding: 100px 20px;
          }
          
          .cta-title-minimal {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </section>
  );
};

export default CtaBanner;
