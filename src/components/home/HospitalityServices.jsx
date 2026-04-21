import React from 'react';
import { motion } from 'framer-motion';

const hospitalityServices = [
  {
    title: "RSVP Assistance",
    description: "Comprehensive guest management including check-in, check-out, and attendance tracking."
  },
  {
    title: "Logistics Management",
    description: "Seamless pickup and drop coordination for guests, ensuring timely arrivals and departures."
  },
  {
    title: "Luggage Supervision",
    description: "Dedicated tagging and identification system to ensure guest belongings are handled with care."
  },
  {
    title: "Help Desk",
    description: "Providing real-time function updates and assistance via personalized calls and SMS."
  },
  {
    title: "Runners & Ground Support",
    description: "Efficient ground work management and meticulous placement of welcome hampers."
  },
  {
    title: "Shadows (Personal Assistance)",
    description: "Exclusive personal assistants for the bride and groom to handle every immediate need."
  },
  {
    title: "Vendor Management",
    description: "Complete onsite coordination and management of all specialized wedding vendors."
  },
  {
    title: "Food & Beverage Manager",
    description: "Strict quality control and management of F&B services to ensure culinary excellence."
  }
];

const HospitalityServices = () => {
  return (
    <section className="hospitality-section bg-watermark">
      <div className="container">
        <div className="text-center mb-12">
          <span className="section-label">GUEST EXPERIENCE</span>
          <h2 className="section-title">Hospitality Services</h2>
          <div className="gold-divider mx-auto"></div>
          <p className="section-subtitle">
            We believe in treating your guests with the utmost care and professionalism, ensuring a seamless experience for everyone involved.
          </p>
        </div>

        <div className="hospitality-grid">
          {hospitalityServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hospitality-item"
            >
              <div className="item-number-wrapper">
                <span className="item-number">{index + 1}</span>
              </div>
              <div className="item-content">
                <h3 className="item-title">{service.title}</h3>
                <p className="item-description">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hospitality-section {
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
          margin-bottom: 20px;
          text-transform: uppercase;
          font-weight: 500;
        }

        .section-title {
          font-family: var(--font-title);
          font-size: clamp(2.5rem, 4vw, 3.5rem);
          color: var(--color-primary);
          margin-bottom: 25px;
          letter-spacing: 0.02em;
        }

        .section-subtitle {
          font-family: var(--font-body);
          font-size: 18px;
          color: var(--color-text-muted);
          max-width: 800px;
          margin: 30px auto 0;
          font-weight: 300;
          line-height: 1.8;
          letter-spacing: 0.02em;
        }

        .gold-divider {
          width: 80px;
          height: 1px;
          background: var(--gold-gradient);
        }

        .hospitality-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        }

        .hospitality-item {
          background: #FFFFFF;
          padding: 45px;
          display: flex;
          gap: 35px;
          transition: var(--transition-smooth);
          border: var(--gold-border);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          border-radius: 4px;
        }

        .hospitality-item:hover {
          transform: translateY(-8px);
          border-color: var(--color-secondary);
          box-shadow: 0 20px 60px rgba(var(--color-primary-rgb), 0.12);
        }

        .item-number-wrapper {
          flex-shrink: 0;
        }

        .item-number {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background: var(--maroon-gradient);
          color: #FFFFFF;
          border-radius: 50%;
          font-family: var(--font-title);
          font-size: 24px;
          font-weight: 600;
          box-shadow: 0 5px 15px rgba(var(--color-primary-rgb), 0.3);
          transition: var(--transition-smooth);
        }

        .hospitality-item:hover .item-number {
          transform: scale(1.1);
          box-shadow: 0 8px 25px rgba(var(--color-primary-rgb), 0.4);
        }

        .item-title {
          font-family: var(--font-title);
          font-size: 24px;
          color: var(--color-primary);
          margin-bottom: 15px;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .item-description {
          font-family: var(--font-body);
          font-size: 16px;
          color: var(--color-text-muted);
          line-height: 1.8;
          margin: 0;
          letter-spacing: 0.02em;
        }

        @media (max-width: 992px) {
          .hospitality-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .hospitality-item {
            flex-direction: column;
            gap: 20px;
            padding: 30px;
          }
          
          .item-title {
            font-size: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default HospitalityServices;
