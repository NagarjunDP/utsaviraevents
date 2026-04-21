import React from 'react';
import { motion } from 'framer-motion';
import {
  Building,
  Sparkle,
  Volume2,
  Mic,
  Music,
  GlassWater,
  Cake as CakeIcon,
  HeartHandshake,
  Mail,
  Anchor,
  Music2,
  Drum,
  User,
  Paintbrush,
  Users,
  Camera,
  Gift,
  Utensils
} from 'lucide-react';

const services = [
  { name: "Venue Bookings", icon: <Building size={20} /> },
  { name: "All Types of Decoration", icon: <Sparkle size={20} /> },
  { name: "Sound & Light Setup", icon: <Volume2 size={20} /> },
  { name: "Stage Setup & LED Wall", icon: <Building size={20} /> },
  { name: "Special Effects", icon: <Sparkle size={20} /> },
  { name: "Bar Setups", icon: <GlassWater size={20} /> },
  { name: "Cakes", icon: <CakeIcon size={20} /> },
  { name: "Hospitality Services", icon: <HeartHandshake size={20} /> },
  { name: "Stationery Items", icon: <Mail size={20} /> },
  { name: "Anchor", icon: <Mic size={20} /> },
  { name: "Live Bands", icon: <Music size={20} /> },
  { name: "DJ Based Bands", icon: <Music2 size={20} /> },
  { name: "Singers", icon: <Mic size={20} /> },
  { name: "DJ Jockey", icon: <Music size={20} /> },
  { name: "Percussion Artists", icon: <Drum size={20} /> },
  { name: "VJ Jockey", icon: <User size={20} /> },
  { name: "Russian Artists", icon: <User size={20} /> },
  { name: "Dholi’s", icon: <Drum size={20} /> },
  { name: "Live Paintings", icon: <Paintbrush size={20} /> },
  { name: "Artist Management", icon: <Users size={20} /> },
  { name: "Bride & Groom Entries", icon: <Anchor size={20} /> },
  { name: "Choreographers", icon: <Users size={20} /> },
  { name: "Make Up Artists", icon: <Paintbrush size={20} /> },
  { name: "Photography Team", icon: <Camera size={20} /> },
  { name: "Gift Hampers", icon: <Gift size={20} /> },
  { name: "Caterers", icon: <Utensils size={20} /> }
];

// Split services into two rows
const row1 = services.slice(0, 13);
const row2 = services.slice(13);

const MarqueeRow = ({ items, direction = "left", speed = 40 }) => {
  // Triple the items to ensure smooth loop without gaps
  const tripledItems = [...items, ...items, ...items];

  return (
    <div className="marquee-wrapper">
      <motion.div
        className="marquee-content"
        animate={{
          x: direction === "left" ? [0, -100 * items.length] : [-100 * items.length, 0]
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {tripledItems.map((service, index) => (
          <div key={index} className="service-card-minimal">
            <div className="icon-box">{service.icon}</div>
            <span className="name-tag">{service.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const ServicesGrid = () => {
  return (
    <section className="services-section-minimal">
      <div className="container-fluid overflow-hidden p-0">
        <div className="header-content text-center mb-12">
          <span className="section-label">OUR EXPERTISE</span>
          <h2 className="section-title">Seamless Event Services</h2>
          <div className="gold-divider mx-auto"></div>
        </div>

        <div className="marquee-container">
          {/* First Row: Moving Left */}
          <MarqueeRow items={row1} direction="left" speed={35} />

          {/* Second Row: Moving Right */}
          <div className="mt-8">
            <MarqueeRow items={row2} direction="right" speed={45} />
          </div>
        </div>
      </div>

      <style jsx>{`
        .services-section-minimal {
          padding: 80px 0;
          background-color: var(--color-primary);
          background-image: radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 70%);
          color: #FFFFFF;
          overflow: hidden;
        }

        .header-content {
          margin-bottom: 60px;
          padding: 0 20px;
        }

        .text-center { text-align: center; }
        .mx-auto { margin-left: auto; margin-right: auto; }

        .section-label {
          display: block;
          font-family: var(--font-ui);
          font-size: 11px;
          letter-spacing: 0.6em;
          color: var(--color-secondary);
          margin-bottom: 12px;
          text-transform: uppercase;
          font-weight: 600;
        }

        .section-title {
          font-family: var(--font-title);
          font-size: clamp(2rem, 4vw, 3rem);
          color: #FFFFFF;
          margin-bottom: 15px;
          font-weight: 500;
        }

        .gold-divider {
          width: 60px;
          height: 1px;
          background: var(--color-secondary);
          opacity: 0.6;
        }

        .marquee-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 20px 0;
          position: relative;
        }

        /* Subtle Fade Gradients on edges */
        .marquee-container::before,
        .marquee-container::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          width: 150px;
          z-index: 2;
          pointer-events: none;
        }

        .marquee-container::before {
          left: 0;
          background: linear-gradient(to right, var(--color-primary) 0%, transparent 100%);
        }

        .marquee-container::after {
          right: 0;
          background: linear-gradient(to left, var(--color-primary) 0%, transparent 100%);
        }

        .marquee-wrapper {
          display: flex;
          overflow: hidden;
          width: 100%;
        }

        .marquee-content {
          display: flex;
          gap: 20px;
          padding-left: 10px;
        }

        .service-card-minimal {
          flex: 0 0 auto;
          width: 220px;
          height: 70px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(212, 175, 55, 0.15);
          border-radius: 12px;
          display: flex;
          align-items: center;
          padding: 0 20px;
          gap: 15px;
          transition: all 0.3s ease;
          cursor: default;
        }

        .service-card-minimal:hover {
          background: rgba(212, 175, 55, 0.08);
          border-color: var(--color-secondary);
          transform: translateY(-2px);
        }

        .icon-box {
          color: var(--color-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.9;
        }

        .name-tag {
          font-family: var(--font-body);
          font-size: 13px;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.9);
          letter-spacing: 0.03em;
          white-space: nowrap;
        }

        .mt-8 { margin-top: 5px; }

        @media (max-width: 768px) {
          .services-section-minimal { padding: 50px 0; }
          .service-card-minimal { width: 180px; height: 60px; padding: 0 15px; gap: 10px; }
          .name-tag { font-size: 12px; }
          .marquee-container::before, .marquee-container::after { width: 60px; }
        }
      `}</style>
    </section>
  );
};

export default ServicesGrid;

// import React from 'react';
// import { motion } from 'framer-motion';
// import {
//   Building,
//   Sparkle,
//   Volume2,
//   Mic,
//   Music,
//   GlassWater,
//   Cake as CakeIcon,
//   HeartHandshake,
//   Mail,
//   Anchor,
//   Music2,
//   Drum,
//   User,
//   Paintbrush,
//   Users,
//   Camera,
//   Gift,
//   Utensils
// } from 'lucide-react';

// const services = [
//   { name: "Venue Bookings", icon: <Building size={24} /> },
//   { name: "All Types of Decoration", icon: <Sparkle size={24} /> },
//   { name: "Sound & Light Setup", icon: <Volume2 size={24} /> },
//   { name: "Stage Setup & LED Wall", icon: <Building size={24} /> },
//   { name: "Special Effects", icon: <Sparkle size={24} /> },
//   { name: "Bar Setups", icon: <GlassWater size={24} /> },
//   { name: "Cakes", icon: <CakeIcon size={24} /> },
//   { name: "Hospitality Services", icon: <HeartHandshake size={24} /> },
//   { name: "Stationery Items", icon: <Mail size={24} /> },
//   { name: "Anchor", icon: <Mic size={24} /> },
//   { name: "Live Bands", icon: <Music size={24} /> },
//   { name: "DJ Based Bands", icon: <Music2 size={24} /> },
//   { name: "Singers", icon: <Mic size={24} /> },
//   { name: "DJ Jockey", icon: <Music size={24} /> },
//   { name: "Percussion Artists", icon: <Drum size={24} /> },
//   { name: "VJ Jockey", icon: <User size={24} /> },
//   { name: "Russian Artists", icon: <User size={24} /> },
//   { name: "Dholi’s", icon: <Drum size={24} /> },
//   { name: "Live Paintings", icon: <Paintbrush size={24} /> },
//   { name: "Artist Management", icon: <Users size={24} /> },
//   { name: "Bride & Groom Entries", icon: <Anchor size={24} /> },
//   { name: "Choreographers", icon: <Users size={24} /> },
//   { name: "Make Up Artists", icon: <Paintbrush size={24} /> },
//   { name: "Photography Team", icon: <Camera size={24} /> },
//   { name: "Gift Hampers", icon: <Gift size={24} /> },
//   { name: "Caterers", icon: <Utensils size={24} /> }
// ];

// const ServicesGrid = () => {
//   return (
//     <section className="services-section">
//       <div className="container">
//         <div className="text-center mb-12">
//           <span className="section-label">OUR EXPERTISE</span>
//           <h2 className="section-title">Services We Offer</h2>
//           <div className="gold-divider mx-auto"></div>
//           <p className="section-subtitle">
//             From meticulous planning to grand execution, we offer a comprehensive range of luxury services to make your event extraordinary.
//           </p>
//         </div>

//         <div className="services-grid">
//           {services.map((service, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
//               className="service-card"
//             >
//               <div className="icon-wrapper">{service.icon}</div>
//               <h3 className="service-name">{service.name}</h3>
//               <div className="card-border"></div>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         .services-section {
//           padding: 120px 0;
//           background-color: var(--color-bg);
//           position: relative;
//         }

//         .text-center {
//           text-align: center;
//         }

//         .mb-12 {
//           margin-bottom: 80px;
//         }

//         .mx-auto {
//           margin-left: auto;
//           margin-right: auto;
//         }

//         .section-label {
//           display: block;
//           font-family: var(--font-ui);
//           font-size: 13px;
//           letter-spacing: 0.5em;
//           color: var(--color-primary);
//           margin-bottom: 15px;
//           text-transform: uppercase;
//           font-weight: 500;
//         }

//         .section-title {
//           font-family: var(--font-title);
//           font-size: clamp(2.5rem, 4vw, 3.5rem);
//           color: var(--color-primary);
//           margin-bottom: 20px;
//           letter-spacing: 0.02em;
//         }

//         .section-subtitle {
//           font-family: var(--font-body);
//           font-size: 18px;
//           color: var(--color-text-muted);
//           max-width: 800px;
//           margin: 30px auto 0;
//           font-weight: 300;
//           line-height: 1.8;
//           letter-spacing: 0.02em;
//         }

//         .gold-divider {
//           width: 80px;
//           height: 1px;
//           background: var(--gold-gradient);
//         }

//         .services-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 30px;
//         }

//         .service-card {
//           position: relative;
//           background: #FFFFFF;
//           padding: 40px 20px;
//           text-align: center;
//           transition: var(--transition-smooth);
//           border: var(--gold-border);
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           min-height: 180px;
//           border-radius: 4px;
//         }

//         .service-card:hover {
//           transform: translateY(-10px);
//           box-shadow: 0 15px 40px rgba(93, 20, 33, 0.12);
//           border-color: var(--color-secondary);
//         }

//         .icon-wrapper {
//           width: 60px;
//           height: 60px;
//           background: var(--color-champagne);
//           color: var(--color-primary);
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           margin-bottom: 20px;
//           transition: var(--transition-smooth);
//         }

//         .service-card:hover .icon-wrapper {
//           background: var(--maroon-gradient);
//           color: #FFFFFF;
//           transform: scale(1.1);
//           box-shadow: 0 5px 15px rgba(93, 20, 33, 0.3);
//         }

//         .service-name {
//           font-family: var(--font-ui);
//           font-size: 14px;
//           font-weight: 600;
//           color: var(--color-primary);
//           margin: 0;
//           letter-spacing: 0.1em;
//           text-transform: uppercase;
//         }

//         .card-border {
//           position: absolute;
//           bottom: 0;
//           left: 50%;
//           width: 0;
//           height: 3px;
//           background: var(--gold-gradient);
//           transition: var(--transition-smooth);
//           transform: translateX(-50%);
//         }

//         .service-card:hover .card-border {
//           width: 60%;
//         }

//         @media (max-width: 1200px) {
//           .services-grid {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         @media (max-width: 900px) {
//           .services-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 500px) {
//           .services-grid {
//             grid-template-columns: 1fr;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default ServicesGrid;
