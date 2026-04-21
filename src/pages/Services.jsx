import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ServicesGrid from '../components/home/ServicesGrid';

const services = [
    {
        id: "venue-booking",
        title: "Venue Booking",
        description: "Finding the perfect stage for your story. We scout, negotiate, and secure the most stunning locations that align with your vision and guest count.",
        includes: ["Destination Scouting", "Price Negotiation", "Contract Management", "Site Inspections"],
        image: "ven1.jpeg"
    },
    {
        id: "decoration",
        title: "Decoration",
        description: "Transforming spaces into breathtaking backdrops. Our in-house design team crafts bespoke themes, from traditional elegance to modern chic.",
        includes: ["Theme Design", "Floral Arrangements", "Lighting Concepts", "Stage & Mandap Decor"],
        image: "deco1.jpeg"
    },
    {
        id: "entertainment",
        title: "Entertainment",
        description: "Performers, DJs, live acts — curated for your vibe. We bring the energy and soul to your celebration with world-class artists.",
        includes: ["Live Bands & Singers", "Celebrity DJs", "Traditional Performers", "Sound & AV Setup"],
        image: "ent1.jpeg"
    },
    {
        id: "photography",
        title: "Photography",
        description: "Capturing every tear, laugh, and stolen glance. Our cinematographers tell your story through an editorial and emotional lens.",
        includes: ["Candid Photography", "Cinematic Films", "Pre-wedding Shoots", "Same-day Edits"],
        image: "photo1.jpeg"
    },
    {
        id: "choreography",
        title: "Choreography",
        description: "Your first dance, perfectly choreographed. We bring professional dance masters to ensure your Sangeet is nothing short of a Bollywood production.",
        includes: ["Sangeet Production", "Concept Choreography", "Backstage Management", "Music Mixing"],
        image: "choreo1.jpeg"
    },
    {
        id: "hospitality",
        title: "Hospitality",
        description: "Seamless guest experience, start to finish. We handle the RSVPs, check-ins, and on-ground helpdesk so you can be a guest at your own wedding.",
        includes: ["RSVP Management", "Helpdesk Setup", "Airport Transfers", "Room Placement"],
        image: "hosp1.jpeg"
    }
];

const Services = () => {
    return (
        <main className="services-page">
            <section className="services-hero">
                <div className="container relative">
                    <img src="/logo-v2.png" alt="" className="services-hero-ghost" />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2 }}
                        className="services-hero-content"
                    >
                        <span className="eyebrow-gold">OUR OFFERINGS</span>
                        <h1 className="hero-title">
                            Refined Services for <br /><span className="italic">Unforgettable</span> Events
                        </h1>
                    </motion.div>
                </div>
            </section>

            <div className="services-grid-wrapper">
                <ServicesGrid />
            </div>

            {services.map((service, index) => (
                <section key={service.id} className="service-detail-section" id={service.id}>
                    <div className="container service-detail-grid">
                        <motion.div
                            className={`service-detail-content ${index % 2 !== 0 ? 'order-2' : ''}`}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="service-number">0{index + 1}</span>
                            <h2 className="service-detail-title">{service.title}</h2>
                            <p className="service-detail-desc">{service.description}</p>
                            <ul className="service-includes">
                                {service.includes.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>

                            {/* ✅ FIXED ROUTING HERE */}
                            <Link to="/contact" className="btn-vadhaiyaan-gold">
                                Request Consultation
                            </Link>

                        </motion.div>

                        <motion.div
                            className="service-detail-image-wrapper"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <img src={service.image} alt={service.title} className="service-image-refined" />
                        </motion.div>
                    </div>
                </section>
            ))}

            <style jsx>{`
        .services-page { 
            background-color: #FFFFFF; 
            overflow-x: hidden;
        }
        .relative { position: relative; }
        
        .services-hero { 
            padding: 160px 0 80px;
            background-color: #FDFDFB; 
            text-align: center;
            overflow: hidden;
            position: relative;
        }

        .services-hero-ghost {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            height: 250px;
            opacity: 0.04;
            pointer-events: none;
            filter: grayscale(1);
        }

        .services-hero-content {
            position: relative;
            z-index: 10;
        }

        .eyebrow-gold {
            font-family: var(--font-ui);
            font-size: 11px;
            letter-spacing: 0.5em;
            color: #C6A75E;
            display: block;
            margin-bottom: 25px;
            text-transform: uppercase;
            font-weight: 600;
        }

        .hero-title { 
            font-family: var(--font-display); 
            font-size: clamp(2.5rem, 6vw, 4.5rem); 
            color: #1A1A1A; 
            line-height: 1.05; 
            font-weight: 300;
            letter-spacing: -0.02em;
        }
        .hero-title .italic { 
            font-style: italic; 
            color: #C6A75E; 
        }

        .services-grid-wrapper {
            margin-top: -30px;
            position: relative;
            z-index: 20;
        }
        
        /* Detailed Sections */
        .service-detail-section {
          min-height: 70vh;
          display: flex;
          align-items: center;
          padding: 100px 0;
          border-bottom: 1px solid rgba(0,0,0,0.02);
          position: relative;
        }
        
        .service-detail-section:nth-of-type(even) { 
            background-color: #F9F9F7; 
        }
        
        .service-detail-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 100px;
          align-items: center;
        }

        .service-number {
            font-family: var(--font-display);
            font-size: 16px;
            color: #C6A75E;
            display: block;
            margin-bottom: 25px;
            font-weight: 300;
            letter-spacing: 0.3em;
        }
        
        .service-detail-title { 
            font-family: var(--font-display); 
            font-size: clamp(2.2rem, 5vw, 3.8rem); 
            margin-bottom: 30px; 
            color: #1A1A1A; 
            font-style: italic; 
            font-weight: 300;
            line-height: 1.1;
        }
        .service-detail-desc { 
            font-family: var(--font-body); 
            font-size: 1.15rem; 
            color: #4A4A4A; 
            margin-bottom: 40px; 
            line-height: 1.8; 
            font-weight: 300;
            max-width: 90%;
        }
        
        .service-includes { 
            margin-bottom: 50px; 
            display: grid; 
            grid-template-columns: 1fr 1fr; 
            gap: 15px; 
        }
        .service-includes li {
          position: relative;
          padding-left: 25px;
          font-family: var(--font-ui);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: #666666;
          font-weight: 500;
        }
        .service-includes li::before {
          content: '✦';
          position: absolute;
          left: 0;
          color: #C6A75E;
          font-size: 11px;
        }

        .btn-vadhaiyaan-gold {
            display: inline-block;
            padding: 18px 42px;
            background: #C6A75E;
            color: white;
            font-family: var(--font-ui);
            font-size: 12px;
            letter-spacing: 0.25em;
            text-transform: uppercase;
            text-decoration: none;
            transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
            font-weight: 600;
            border: 1px solid #C6A75E;
        }

        .btn-vadhaiyaan-gold:hover {
            background: transparent;
            color: #C6A75E;
            transform: translateY(-3px);
            box-shadow: 0 15px 30px rgba(198, 167, 94, 0.15);
        }
        
        .service-detail-image-wrapper {
            position: relative;
            box-shadow: 0 30px 60px rgba(0,0,0,0.08);
        }

        .service-image-refined {
          width: 100%;
          height: 650px;
          object-fit: cover;
          display: block;
        }
        
        .order-2 { order: 2; }
        
        @media (max-width: 1200px) {
            .service-detail-grid { gap: 60px; }
            .service-image-refined { height: 500px; }
        }

        @media (max-width: 992px) {
          .services-hero { padding: 120px 0 60px; }
          .service-detail-section { padding: 80px 0; }
          .service-detail-grid { grid-template-columns: 1fr; gap: 50px; }
          .order-2 { order: 0; }
          .service-image-refined { height: 450px; }
          .service-detail-title { font-size: 2.5rem; }
          .service-detail-desc { max-width: 100%; }
          .service-includes { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 576px) {
            .service-includes { grid-template-columns: 1fr; }
            .service-image-refined { height: 350px; }
            .hero-title { font-size: 2.2rem; }
            .btn-vadhaiyaan-gold { width: 100%; text-align: center; }
        }
      `}</style>
        </main>
    );
};

export default Services;

// import React from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import ServicesGrid from '../components/home/ServicesGrid';

// const services = [
//     {
//         id: "venue-booking",
//         title: "Venue Booking",
//         description: "Finding the perfect stage for your story. We scout, negotiate, and secure the most stunning locations that align with your vision and guest count.",
//         includes: ["Destination Scouting", "Price Negotiation", "Contract Management", "Site Inspections"],
//         image: "ven1.jpeg"
//     },
//     {
//         id: "decoration",
//         title: "Decoration",
//         description: "Transforming spaces into breathtaking backdrops. Our in-house design team crafts bespoke themes, from traditional elegance to modern chic.",
//         includes: ["Theme Design", "Floral Arrangements", "Lighting Concepts", "Stage & Mandap Decor"],
//         image: "deco1.jpeg"
//     },
//     {
//         id: "entertainment",
//         title: "Entertainment",
//         description: "Performers, DJs, live acts — curated for your vibe. We bring the energy and soul to your celebration with world-class artists.",
//         includes: ["Live Bands & Singers", "Celebrity DJs", "Traditional Performers", "Sound & AV Setup"],
//         image: "ent1.jpeg"
//     },
//     {
//         id: "photography",
//         title: "Photography",
//         description: "Capturing every tear, laugh, and stolen glance. Our cinematographers tell your story through an editorial and emotional lens.",
//         includes: ["Candid Photography", "Cinematic Films", "Pre-wedding Shoots", "Same-day Edits"],
//         image: "photo1.jpeg"
//     },
//     {
//         id: "choreography",
//         title: "Choreography",
//         description: "Your first dance, perfectly choreographed. We bring professional dance masters to ensure your Sangeet is nothing short of a Bollywood production.",
//         includes: ["Sangeet Production", "Concept Choreography", "Backstage Management", "Music Mixing"],
//         image: "choreo1.jpeg"
//     },
//     {
//         id: "hospitality",
//         title: "Hospitality",
//         description: "Seamless guest experience, start to finish. We handle the RSVPs, check-ins, and on-ground helpdesk so you can be a guest at your own wedding.",
//         includes: ["RSVP Management", "Helpdesk Setup", "Airport Transfers", "Room Placement"],
//         image: "hosp1.jpeg"
//     }
// ];

// const Services = () => {
//     return (
//         <main className="services-page">
//             <section className="services-hero">
//                 <div className="container relative">
//                     <img src="/logo-v2.png" alt="" className="services-hero-ghost" />
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 1.2 }}
//                         className="services-hero-content"
//                     >
//                         <span className="eyebrow-gold">OUR OFFERINGS</span>
//                         <h1 className="hero-title">
//                             Refined Services for <br /><span className="italic">Unforgettable</span> Events
//                         </h1>
//                     </motion.div>
//                 </div>
//             </section>

//             <ServicesGrid />

//             {services.map((service, index) => (
//                 <section key={service.id} className="service-detail-section" id={service.id}>
//                     <div className="container service-detail-grid">
//                         <motion.div
//                             className={`service-detail-content ${index % 2 !== 0 ? 'order-2' : ''}`}
//                             initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
//                             whileInView={{ opacity: 1, x: 0 }}
//                             transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
//                         >
//                             <span className="service-number">0{index + 1}</span>
//                             <h2 className="service-detail-title">{service.title}</h2>
//                             <p className="service-detail-desc">{service.description}</p>
//                             <ul className="service-includes">
//                                 {service.includes.map((item, i) => (
//                                     <li key={i}>{item}</li>
//                                 ))}
//                             </ul>

//                             {/* ✅ FIXED ROUTING HERE */}
//                             <Link to="/contact" className="btn-vadhaiyaan-gold">
//                                 Request Consultation
//                             </Link>

//                         </motion.div>

//                         <motion.div
//                             className="service-detail-image-wrapper"
//                             initial={{ opacity: 0, scale: 0.95 }}
//                             whileInView={{ opacity: 1, scale: 1 }}
//                             transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
//                         >
//                             <img src={service.image} alt={service.title} className="service-image-refined" />
//                         </motion.div>
//                     </div>
//                 </section>
//             ))}

//             <style jsx>{`
//               /* Your entire CSS remains exactly the same */
//             `}</style>
//         </main>
//     );
// };

// export default Services;
