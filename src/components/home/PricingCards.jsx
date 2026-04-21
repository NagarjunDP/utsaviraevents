import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const pricingPlans = [
  {
    id: 1,
    category: "Standard",
    title: "Wedding Package",
    price: "₹30 Lacs – ₹40 Lacs",
    guests: "100–150 Guests",
    description: "Thoughtfully designed for families who want a beautiful, well-managed wedding celebration within a practical budget. Perfect for gatherings of around 100 to 150 guests.",
    tags: ["Planning", "Design", "Coordination"]
  },
  {
    id: 2,
    category: "Signature",
    title: "Wedding Experience",
    price: "₹50,00,000",
    guests: "100–150 Guests",
    description: "Crafting celebrations that feel royal, seamless, and unforgettable. An all-inclusive wedding package blending elegance with vibrant traditions for an intimate yet grand celebration.",
    tags: ["Royal", "Seamless", "All-Inclusive"]
  },
  {
    id: 3,
    category: "Luxury",
    title: "Budget Optimized Edition",
    price: "₹60 Lacs – ₹80 Lacs",
    guests: "150–250 Guests",
    property: "4★–5★ Premium Properties",
    description: "Elevating weddings into grand, immersive experiences. Crafted for families who want scale, elegance, and premium hospitality—without losing budget control.",
    tags: ["Immersive", "Scale", "Premium"]
  },
  {
    id: 4,
    category: "Ultra Luxury",
    title: "Legacy Celebrations",
    price: "₹80 Lacs – ₹1.2 Cr",
    guests: "200–300 Guests",
    property: "5★ Premium Property",
    description: "Curating legacy celebrations for families seeking grandeur, exclusivity, and flawless execution. Designed for those who want the absolute pinnacle of luxury.",
    tags: ["Grandeur", "Legacy", "Exclusivity"]
  },
  {
    id: 5,
    category: "Royal",
    title: "Wedding Package",
    price: "₹1.5 Cr – ₹2 Cr",
    guests: "200–300 Guests",
    duration: "2–3 Days Celebration",
    style: "Royal Heritage | Grand",
    description: "The crown jewel of our offerings. Traditional depth with a modern finish for an truly epic heritage celebration on a grand scale.",
    tags: ["Heritage", "Royal", "Epic"]
  }
];

const PricingCards = () => {
  return (
    <section className="pricing-section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="section-label-alt">INVESTMENT</span>
          <h2 className="section-title-alt">Curated <span className="italic">Wedding Plans</span></h2>
          <p className="section-intro">
            From intimate gatherings to royal heritage celebrations, we offer budget-optimized luxury experiences tailored to your vision.
          </p>
        </div>

        <div className="pricing-slider-wrapper">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoHeight={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pricing-swiper"
          >
            {pricingPlans.map((plan) => (
              <SwiperSlide key={plan.id}>
                <div className="plan-card">
                  <div className="card-top">
                    <span className="plan-category">{plan.category}</span>
                    <h3 className="plan-title">{plan.title}</h3>
                    <div className="plan-price">{plan.price}</div>
                  </div>

                  <div className="card-body">
                    <div className="plan-meta">
                      <span className="meta-item">👥 {plan.guests}</span>
                      {plan.property && <span className="meta-item">🏨 {plan.property}</span>}
                      {plan.duration && <span className="meta-item">🕒 {plan.duration}</span>}
                      {plan.style && <span className="meta-item">🏛️ {plan.style}</span>}
                    </div>
                    <p className="plan-desc">{plan.description}</p>
                  </div>

                  <div className="card-footer">
                    <div className="tag-row">
                      {plan.tags.map(tag => (
                        <span key={tag} className="plan-tag">{tag}</span>
                      ))}
                    </div>
                    <button className="plan-button">Request Full Quote</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx>{`
        .pricing-section {
          padding: 80px 0 100px;
          background-color: var(--color-bg);
          position: relative;
        }

        .text-center { text-align: center; }
        .mb-16 { margin-bottom: 60px; }

        .section-label-alt {
          display: block;
          font-family: var(--font-ui);
          font-size: 11px;
          letter-spacing: 0.5em;
          color: var(--color-primary);
          margin-bottom: 12px;
          text-transform: uppercase;
          font-weight: 600;
        }

        .section-title-alt {
          font-family: var(--font-display);
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          color: var(--color-primary);
          margin-bottom: 20px;
          font-weight: 400;
        }

        .section-title-alt .italic { font-style: italic; color: var(--color-secondary); }

        .section-intro {
          font-family: var(--font-display);
          font-size: 16px;
          color: var(--color-text-muted);
          max-width: 650px;
          margin: 0 auto;
          line-height: 1.5;
          font-style: italic;
        }

        .pricing-slider-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding-bottom: 40px;
        }

        .plan-card {
          background: #FFFFFF;
          border: 1px solid rgba(var(--color-primary-rgb), 0.1);
          display: flex;
          flex-direction: column;
          transition: var(--transition-smooth);
          border-radius: 8px;
          overflow: hidden;
          height: fit-content; /* Hug content tightly */
          box-shadow: 0 10px 40px rgba(0,0,0,0.03);
          margin: 10px 0;
        }

        .plan-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-secondary);
          box-shadow: var(--luxury-shadow);
        }

        .card-top { 
          background: var(--maroon-gradient);
          padding: 25px 20px;
          text-align: center;
          color: var(--color-white);
        }

        .plan-category {
          font-family: var(--font-ui);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          color: var(--color-secondary);
          display: block;
          margin-bottom: 8px;
          font-weight: 700;
        }

        .plan-title {
          font-family: var(--font-display);
          font-size: 22px;
          color: var(--color-white);
          margin-bottom: 10px;
          font-weight: 400;
          line-height: 1.2;
        }

        .plan-price {
          font-family: var(--font-display);
          font-size: 28px;
          color: var(--color-secondary);
          font-weight: 400;
          text-shadow: 0 2px 8px rgba(212, 175, 55, 0.15);
        }

        .card-body { 
          padding: 20px;
        }

        .plan-meta {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 12px;
          border-bottom: 1px solid rgba(var(--color-primary-rgb), 0.05);
          padding-bottom: 10px;
        }

        .meta-item {
          font-family: var(--font-ui);
          font-size: 12px;
          color: var(--color-primary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .plan-desc {
          font-family: var(--font-body);
          font-size: 16px;
          color: var(--color-text);
          line-height: 1.5;
          font-weight: 300;
        }

        .card-footer { 
          padding: 0 20px 20px;
        }

        .tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 15px;
        }

        .plan-tag {
          font-family: var(--font-ui);
          font-size: 8px;
          color: var(--color-primary);
          background: rgba(var(--color-primary-rgb), 0.05);
          padding: 3px 8px;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
        }

        .plan-button {
          width: 100%;
          background: var(--maroon-gradient);
          color: var(--color-white);
          border: 1px solid transparent;
          padding: 12px;
          font-family: var(--font-ui);
          text-transform: uppercase;
          letter-spacing: 0.15em;
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-fast);
          border-radius: 4px;
        }

        .plan-button:hover {
          background: var(--color-white);
          color: var(--color-primary);
          border-color: var(--color-primary);
        }

        :global(.pricing-swiper .swiper-pagination-bullet-active) {
          background: var(--color-secondary) !important;
        }

        @media (max-width: 768px) {
          .pricing-section { padding: 80px 0; }
          .pricing-slider-wrapper { padding: 0 20px 40px; }
        }
      `}</style>
    </section>
  );
};

export default PricingCards;
