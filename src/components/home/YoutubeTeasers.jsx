import React from 'react';
import { motion } from 'framer-motion';

const tutorials = [
  {
    videoId: "Mg1kc4lmgLc",
    title: "Deeksha and Kushagra Wedding"
  },
  {
    videoId: "Ck4uDmqavOk",
    title: "Ankita and Harsh wedding"
  },
  {
    videoId: "n5Mj6zmWiJE",
    title: "Kshitiz and Alpriya Destination Weddings"
  },
  {
    videoId: "A-1EN3fbNh0",
    title: "Aditya and Shristi Wedding"
  }
];

const YoutubeTeasers = () => {
  return (
    <section className="youtube-teasers-section bg-watermark">
      <div className="container">
        <div className="text-center mb-12">
          <span className="section-label">CINEMATIC REALITIES</span>
          <h2 className="section-title">Magical Moments</h2>
          <div className="gold-divider mx-auto"></div>
        </div>

        <div className="teasers-grid">
          {tutorials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="teaser-item"
            >
              <div className="video-wrapper">
                <div className="gold-frame-border"></div>
                <iframe
                  className="video-iframe"
                  src={`https://www.youtube.com/embed/${item.videoId}?rel=0`}
                  title={item.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="teaser-content">
                <h3 className="teaser-title">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .youtube-teasers-section {
          padding: 120px 0;
          background-color: var(--color-bg);
          position: relative;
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

        .teasers-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 50px 40px;
        }

        .teaser-item {
          display: flex;
          flex-direction: column;
        }

        .video-wrapper {
          position: relative;
          padding-bottom: 56.25%; /* 16:9 Aspect Ratio */
          height: 0;
          overflow: hidden;
          background: #000;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
          border-radius: 4px;
        }

        .gold-frame-border {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          border: 1px solid rgba(212, 175, 55, 0.3);
          z-index: 2;
          pointer-events: none;
          transition: border-color 0.4s ease;
        }

        .teaser-item:hover .gold-frame-border {
          border-color: var(--color-secondary);
        }

        .video-iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: none;
        }

        .teaser-content {
          margin-top: 25px;
          text-align: center;
          padding: 0 15px;
        }

        .teaser-title {
          font-family: var(--font-title);
          font-size: 22px;
          color: var(--color-text);
          margin: 0;
          letter-spacing: 0.05em;
          font-weight: 400;
        }

        @media (max-width: 992px) {
          .teasers-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .youtube-teasers-section {
            padding: 80px 0;
          }
          .mb-12 {
            margin-bottom: 50px;
          }
        }

        @media (max-width: 640px) {
          .teaser-title {
            font-size: 18px;
          }
        }
      `}</style>
    </section>
  );
};

export default YoutubeTeasers;
