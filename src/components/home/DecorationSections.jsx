import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const decorationTypes = [
  {
    title: "Haldi Decoration",
    image: "/haldi1.jpeg",
    category: "Haldi",
    description: "Vibrant yellow themes and traditional floral arrangements for your sacred Haldi ceremony."
  },
  {
    title: "Mehendi Decoration",
    image: "/me1.jpeg",
    category: "Mehendi",
    description: "Colorful and quirky decor settings perfect for a celebratory Mehendi afternoon."
  },
  {
    title: "Sangeet Decoration",
    image: "/sang1.jpeg",
    category: "Sangeet",
    description: "Grand stage setups and dramatic lighting to make your Sangeet night a star-studded affair."
  },
  {
    title: "Cocktail Decoration",
    image: "/cock1.jpeg",
    category: "All",
    description: "Sleek, modern, and sophisticated decor elements for an elegant Cocktail evening."
  },
  {
    title: "Wedding Decoration",
    image: "/wed1.jpeg",
    category: "Wedding",
    description: "Royal and timeless mandap designs and entrance decor for the most significant day of your life."
  }
];

const DecorationSections = () => {
  return (
    <section className="decor-section bg-watermark">
      <div className="container">
        <div className="text-center mb-12">
          <span className="section-label">AESTHETIC EXCELLENCE</span>
          <h2 className="section-title">Decoration Specialties</h2>
          <div className="gold-divider mx-auto"></div>
        </div>

        <div className="decor-grid">
          {decorationTypes.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="decor-item"
            >
              <Link to={`/gallery?category=${item.category}`} className="decor-link">
                <div className="decor-image-wrapper">
                  <div className="gold-frame-border"></div>
                  <img src={item.image} alt={item.title} className="decor-image" />
                  <div className="decor-overlay">
                    <h3 className="decor-title">{item.title}</h3>
                  </div>
                </div>
                <div className="decor-content">
                  <p className="decor-description">{item.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .decor-section {
          padding: 120px 0;
          background-color: var(--color-bg);
        }

        .decor-link {
          text-decoration: none;
          color: inherit;
          display: block;
        }

        .text-center {
          text-align: center;
        }

        .mb-12 {
          margin-bottom: 80px;
        }

        .mx-auto {
          margin-left: auto;
          margin-right: auto;
        }

        .section-label {
          display: block;
          font-family: var(--font-ui);
          font-size: 13px;
          letter-spacing: 0.5em;
          color: var(--color-primary);
          margin-bottom: 15px;
          text-transform: uppercase;
          font-weight: 500;
        }

        .section-title {
          font-family: var(--font-title);
          font-size: clamp(2.5rem, 4vw, 3.5rem);
          color: var(--color-primary);
          margin-bottom: 20px;
          letter-spacing: 0.02em;
        }

        .gold-divider {
          width: 80px;
          height: 1px;
          background: var(--gold-gradient);
        }

        .decor-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        .decor-item {
          display: flex;
          flex-direction: column;
        }

        .decor-item:nth-child(4),
        .decor-item:nth-child(5) {
          grid-column: span 1;
          max-width: 100%;
        }

        /* Adjusting for 5 items - centering bottom 2 */
        @media (min-width: 993px) {
          .decor-grid {
             display: grid;
             grid-template-columns: repeat(6, 1fr);
          }
          .decor-item:nth-child(1),
          .decor-item:nth-child(2),
          .decor-item:nth-child(3) {
            grid-column: span 2;
          }
          .decor-item:nth-child(4) {
            grid-column: 2 / span 2;
          }
          .decor-item:nth-child(5) {
            grid-column: 4 / span 2;
          }
        }

        .decor-image-wrapper {
          position: relative;
          aspect-ratio: 4/5;
          overflow: hidden;
          padding: 10px;
          background: #FFFFFF;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          border-radius: 4px;
        }

        .decor-item:hover .decor-image-wrapper {
          transform: translateY(-12px);
          box-shadow: 0 20px 50px rgba(var(--color-primary-rgb), 0.12);
        }

        .gold-frame-border {
          position: absolute;
          top: 15px;
          left: 15px;
          right: 15px;
          bottom: 15px;
          border: var(--gold-border);
          z-index: 2;
          pointer-events: none;
          transition: border-color 0.4s ease;
        }

        .decor-item:hover .gold-frame-border {
          border-color: var(--color-secondary);
        }

        .decor-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .decor-item:hover .decor-image {
          transform: scale(1.15);
        }

        .decor-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 40px 30px;
          background: linear-gradient(to top, rgba(74, 14, 26, 0.95), transparent);
          z-index: 2;
          text-align: center;
        }

        .decor-title {
          font-family: var(--font-title);
          font-size: 24px;
          color: #FFFFFF;
          margin: 0;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }

        .decor-content {
          margin-top: 30px;
          text-align: center;
          padding: 0 10px;
        }

        .decor-description {
          font-family: var(--font-body);
          font-size: 15px;
          color: var(--color-text-muted);
          line-height: 1.8;
          margin: 0;
          letter-spacing: 0.02em;
        }

        @media (max-width: 992px) {
          .decor-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }
          .decor-item:nth-child(4),
          .decor-item:nth-child(5) {
            grid-column: auto;
          }
        }

        @media (max-width: 640px) {
          .decor-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default DecorationSections;
