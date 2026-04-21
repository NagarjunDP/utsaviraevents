import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Instagram } from "lucide-react";

const About = () => {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    };

    const staggerContainer = {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true },
        transition: { staggerChildren: 0.2 }
    };

    return (
        <main className="about-v3">
            <div className="container-minimal">
                {/* SECTION 1: THE BRAND */}
                <motion.section {...staggerContainer} className="about-section top-border">
                    <motion.span variants={fadeIn} className="eyebrow-gold">OUR STORY</motion.span>
                    <motion.h1 variants={fadeIn} className="about-title">
                        Crafting moments <br />
                        <span className="italic">that resonate for a lifetime.</span>
                    </motion.h1>
                    <motion.div variants={fadeIn} className="about-content-main">
                        <p>
                            With over 10+ years of hands-on experience in the wedding industry and 5+ years established under our brand name, we bring passion, precision, and deep expertise to every celebration we curate. Having successfully planned and executed numerous weddings across styles and scales, we understand that every couple’s story is unique — and it deserves to be celebrated that way.
                        </p>
                    </motion.div>
                </motion.section>

                {/* SECTION 2: THE PHILOSOPHY & WORK */}
                <motion.section {...staggerContainer} className="about-section">
                    <motion.span variants={fadeIn} className="eyebrow-gold">THE EXPERIENCE</motion.span>
                    <motion.h2 variants={fadeIn} className="about-subtitle">
                        Seamless celebrations <br />
                        <span className="italic">across destinations.</span>
                    </motion.h2>
                    <motion.div variants={fadeIn} className="about-content-sub">
                        <p>
                            We proudly work pan-India, curating seamless celebrations across cities and destinations. From intimate gatherings to grand destination weddings, we specialize in transforming beautiful locations into unforgettable experiences. Our strength lies in meticulous planning, strong vendor coordination, refined aesthetics, and ensuring smooth execution from the first consultation to the final farewell.
                        </p>
                        <p className="mt-paragraph">
                            For us, weddings are not just events — they are once-in-a-lifetime moments crafted with emotion, elegance, and thoughtful detail, making every celebration truly memorable.
                        </p>
                    </motion.div>
                </motion.section>

                {/* SECTION 3: CONTACT & DETAILS */}
                <motion.section {...staggerContainer} className="about-section no-border mb-spacing">
                    <motion.span variants={fadeIn} className="eyebrow-gold">GET IN TOUCH</motion.span>
                    <motion.div variants={fadeIn} className="contact-grid">

                        <div className="contact-item">
                            <MapPin className="contact-icon" size={24} />
                            <div>
                                <h4>Headquarters</h4>
                                <p>Pitampura, New Delhi 110034</p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <Mail className="contact-icon" size={24} />
                            <div>
                                <h4>Contact Details</h4>
                                <p><a href="mailto:vadhaiyaanji@gmail.com">vadhaiyaanji@gmail.com</a></p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <Phone className="contact-icon" size={24} />
                            <div>
                                <h4>Phone</h4>
                                <p><a href="tel:+919811567604">+91 9811567604</a></p>
                            </div>
                        </div>

                        <div className="contact-item">
                            <Instagram className="contact-icon" size={24} />
                            <div>
                                <h4>Social Media</h4>
                                <p>
                                    <a href="https://www.instagram.com/vadhaiyaan" target="_blank" rel="noopener noreferrer">
                                        @vadhaiyaan
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div className="contact-item highlight">
                            <div>
                                <h4>Pricing</h4>
                                <p>Starting from ₹3 Lacs</p>
                            </div>
                        </div>

                    </motion.div>
                </motion.section>
            </div>

            <style jsx>{`
                .about-v3 {
                    background-color: var(--color-primary, #3A0F18);
                    color: #FFFFFF;
                    padding: 160px 0 50px;
                    min-height: 100vh;
                }

                .container-minimal {
                    max-width: 1100px;
                    margin: 0 auto;
                    padding: 0 40px;
                }

                .about-section {
                    padding: 100px 0;
                    border-top: 1px solid rgba(212, 175, 55, 0.15);
                }

                .about-section.top-border {
                    border-top: none;
                    padding-top: 0;
                }

                .about-section.no-border {
                    padding-bottom: 0;
                    border-top: none;
                }

                .eyebrow-gold {
                    font-family: var(--font-ui, sans-serif);
                    font-size: 11px;
                    letter-spacing: 0.5em;
                    color: #D4AF37;
                    display: block;
                    margin-bottom: 40px;
                    text-transform: uppercase;
                }

                .about-title {
                    font-family: var(--font-display, serif);
                    font-size: clamp(2.5rem, 8vw, 5rem);
                    font-weight: 300;
                    line-height: 1.1;
                    margin-bottom: 50px;
                    letter-spacing: -0.01em;
                    color: #FFFFFF;
                }

                .about-subtitle {
                    font-family: var(--font-display, serif);
                    font-size: clamp(2rem, 6vw, 3.5rem);
                    font-weight: 300;
                    margin-bottom: 40px;
                    color: #FFFFFF;
                }

                .about-content-main p {
                    font-family: var(--font-body, sans-serif);
                    font-size: 24px;
                    line-height: 1.6;
                    color: rgba(255, 255, 255, 0.9);
                    font-weight: 300;
                    max-width: 800px;
                }

                .about-content-sub p {
                    font-family: var(--font-body, sans-serif);
                    font-size: 18px;
                    line-height: 1.8;
                    color: rgba(255, 255, 255, 0.7);
                    font-weight: 300;
                    max-width: 700px;
                }

                .mt-paragraph {
                    margin-top: 25px;
                }

                .italic {
                    font-style: italic;
                    color: #D4AF37;
                    opacity: 0.9;
                }

                /* Contact Grid */
                .contact-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 40px;
                    margin-top: 20px;
                }

                .contact-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 20px;
                    padding: 25px;
                    border: 1px solid rgba(212, 175, 55, 0.1);
                    background: rgba(0,0,0,0.15);
                    border-radius: 8px;
                    transition: all 0.3s ease;
                }

                .contact-item:hover {
                    border-color: rgba(212, 175, 55, 0.4);
                    background: rgba(212, 175, 55, 0.05);
                    transform: translateY(-2px);
                }

                .contact-item.highlight {
                    grid-column: 1 / -1;
                    justify-content: center;
                    text-align: center;
                    background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(212, 175, 55, 0.05));
                    border: 1px solid rgba(212, 175, 55, 0.3);
                }

                .contact-item.highlight h4 {
                    font-size: 16px;
                    letter-spacing: 0.3em;
                    color: #D4AF37;
                    text-transform: uppercase;
                }

                .contact-item.highlight p {
                    font-size: 28px;
                    font-family: var(--font-display, serif);
                    color: #FFFFFF;
                    margin-top: 10px;
                }

                .contact-icon {
                    color: #D4AF37;
                    margin-top: 4px;
                    flex-shrink: 0;
                }

                .contact-item h4 {
                    font-family: var(--font-ui, sans-serif);
                    font-size: 12px;
                    letter-spacing: 0.15em;
                    color: #D4AF37;
                    text-transform: uppercase;
                    margin-bottom: 8px;
                }

                .contact-item p, .contact-item a {
                    font-family: var(--font-body, sans-serif);
                    font-size: 16px;
                    color: rgba(255, 255, 255, 0.85);
                    text-decoration: none;
                    transition: color 0.3s ease;
                }

                .contact-item a:hover {
                    color: #FFFFFF;
                }

                @media (max-width: 768px) {
                    .about-v3 { padding-top: 120px; }
                    .about-section { padding: 60px 0; }
                    .about-title { font-size: 38px; margin-bottom: 40px; }
                    .about-subtitle { font-size: 28px; }
                    .about-content-main p { font-size: 18px; }
                    .about-content-sub p { font-size: 16px; }
                    
                    .contact-grid {
                        grid-template-columns: 1fr;
                    }

                    .contact-item.highlight p {
                        font-size: 24px;
                    }
                }
            `}</style>
        </main>
    );
};

export default About;

// import React from 'react';
// import { motion } from 'framer-motion';

// const About = () => {
//     const fadeIn = {
//         initial: { opacity: 0, y: 20 },
//         whileInView: { opacity: 1, y: 0 },
//         viewport: { once: true },
//         transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
//     };

//     const staggerContainer = {
//         initial: { opacity: 0 },
//         whileInView: { opacity: 1 },
//         viewport: { once: true },
//         transition: { staggerChildren: 0.2 }
//     };

//     return (
//         <main className="about-v3">
//             <div className="container-minimal">
//                 {/* SECTION 1: THE FOUNDATION */}
//                 <motion.section
//                     {...staggerContainer}
//                     className="about-section top-border"
//                 >
//                     <motion.span variants={fadeIn} className="eyebrow-gold">ESTABLISHED 2019</motion.span>
//                     <motion.h1 variants={fadeIn} className="about-title">
//                         A creative collective <br />
//                         <span className="italic">born in New Delhi.</span>
//                     </motion.h1>
//                     <motion.div variants={fadeIn} className="about-content-main">
//                         <p>
//                             Vadhaiyaan is a premier wedding planning firm located in Pitampura, Delhi.
//                             Founded in 2019, we emerged from a shared vision to redefine the
//                             landscape of Indian celebrations through the lens of modern luxury
//                             and timeless tradition.
//                         </p>
//                     </motion.div>
//                 </motion.section>

//                 {/* SECTION 2: THE TRIO */}
//                 <motion.section
//                     {...staggerContainer}
//                     className="about-section"
//                 >
//                     <motion.span variants={fadeIn} className="eyebrow-gold">THE VISIONARIES</motion.span>
//                     <motion.h2 variants={fadeIn} className="about-subtitle">
//                         Maddy. Aakriti. Yashnit.
//                     </motion.h2>
//                     <motion.div variants={fadeIn} className="about-content-sub">
//                         <p>
//                             Led by this dynamic trio, our team brings together diverse expertise
//                             in design, logistics, and creative direction. We believe that every
//                             wedding is a bespoke masterpiece, waiting to be curated with
//                             precision, passion, and a touch of magic.
//                         </p>
//                     </motion.div>
//                 </motion.section>

//                 {/* SECTION 3: THE PHILOSOPHY */}
//                 <motion.section
//                     {...staggerContainer}
//                     className="about-section no-border"
//                 >
//                     <motion.span variants={fadeIn} className="eyebrow-gold">OUR PHILOSOPHY</motion.span>
//                     <motion.div variants={fadeIn} className="philosophy-wrap">
//                         <h3 className="philo-text">
//                             "We don't just plan events; we create experiences that resonate for a lifetime.
//                             Every detail is artfully curated to tell <span className="italic">your</span> unique story."
//                         </h3>
//                     </motion.div>
//                 </motion.section>
//             </div>

//             <style jsx>{`
//                 .about-v3 {
//                     background-color: #FFFFFF;
//                     color: #1A1A1A;
//                     padding: 160px 0 100px;
//                     min-height: 100vh;
//                 }

//                 .container-minimal {
//                     max-width: 900px;
//                     margin: 0 auto;
//                     padding: 0 40px;
//                 }

//                 .about-section {
//                     padding: 100px 0;
//                     border-top: 1px solid rgba(0,0,0,0.06);
//                 }

//                 .about-section.top-border {
//                     border-top: none;
//                     padding-top: 0;
//                 }

//                 .about-section.no-border {
//                     border-top: none;
//                 }

//                 .eyebrow-gold {
//                     font-family: var(--font-ui);
//                     font-size: 10px;
//                     letter-spacing: 0.5em;
//                     color: #C6A75E;
//                     display: block;
//                     margin-bottom: 40px;
//                     text-transform: uppercase;
//                 }

//                 .about-title {
//                     font-family: var(--font-display);
//                     font-size: clamp(2.5rem, 8vw, 5.5rem);
//                     font-weight: 300;
//                     line-height: 1.1;
//                     margin-bottom: 60px;
//                     letter-spacing: -0.01em;
//                 }

//                 .about-subtitle {
//                     font-family: var(--font-display);
//                     font-size: clamp(2rem, 6vw, 4rem);
//                     font-weight: 300;
//                     margin-bottom: 40px;
//                 }

//                 .about-content-main p {
//                     font-family: var(--font-body);
//                     font-size: 24px;
//                     line-height: 1.6;
//                     color: #444444;
//                     font-weight: 300;
//                     max-width: 800px;
//                 }

//                 .about-content-sub p {
//                     font-family: var(--font-body);
//                     font-size: 20px;
//                     line-height: 1.8;
//                     color: #666666;
//                     font-weight: 300;
//                     max-width: 700px;
//                 }

//                 .philosophy-wrap {
//                     margin-top: 20px;
//                 }

//                 .philo-text {
//                     font-family: var(--font-display);
//                     font-size: 32px;
//                     font-style: italic;
//                     line-height: 1.4;
//                     font-weight: 300;
//                     color: #1A1A1A;
//                     max-width: 750px;
//                 }

//                 .italic {
//                     font-style: italic;
//                     opacity: 0.8;
//                 }

//                 @media (max-width: 768px) {
//                     .about-v3 { padding-top: 120px; }
//                     .about-section { padding: 60px 0; }
//                     .about-title { font-size: 38px; margin-bottom: 40px; }
//                     .about-subtitle { font-size: 32px; }
//                     .about-content-main p { font-size: 18px; }
//                     .about-content-sub p { font-size: 16px; }
//                     .philo-text { font-size: 24px; }
//                     .eyebrow-gold { margin-bottom: 25px; }
//                 }
//             `}</style>
//         </main>
//     );
// };

// export default About;
