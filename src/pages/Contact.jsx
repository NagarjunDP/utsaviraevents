import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Instagram, MessageCircle } from 'lucide-react';

const Contact = () => {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    };

    const contactMethods = [
        {
            icon: <Phone size={20} />,
            label: "Call Us",
            value: "+91 98115 67604",
            link: "tel:+919811567604"
        },
        {
            icon: <Phone size={20} />,
            label: "Call Us",
            value: "+91 9873222132",
            link: "tel:+919873222132"
        },
        {
            icon: <Mail size={20} />,
            label: "Email",
            value: "vadhaiyaanji@gmail.com",
            link: "mailto:vadhaiyaanji@gnail.com "
        }
    ];

    return (
        <main className="contact-v3">
            {/* HERO SECTION */}
            <section className="contact-hero">
                <div className="container relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2 }}
                        className="hero-text-wrap"
                    >
                        <span className="eyebrow-gold">STAY IN TOUCH</span>
                        <h1 className="hero-title">
                            Let's Plan A Perfect <br /><span className="italic">Event Together.</span>
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* DIRECT CONNECT CARDS */}
            <section className="connect-grid-section">
                <div className="container">
                    <div className="connect-masonry">
                        {contactMethods.map((method, index) => (
                            <motion.a
                                key={index}
                                href={method.link}
                                {...fadeIn}
                                transition={{ ...fadeIn.transition, delay: index * 0.1 }}
                                className="connect-card"
                            >
                                <div className="card-icon-wrap">{method.icon}</div>
                                <div className="card-info">
                                    <span className="card-label">{method.label}</span>
                                    <h4 className="card-value">{method.value}</h4>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </section>

            {/* ENQUIRY FORM SECTION */}
            <section className="enquiry-section bg-watermark">
                <div className="container enquiry-grid">
                    <motion.div {...fadeIn} className="enquiry-text">
                        <h2 className="enquiry-title">Plan My Wedding</h2>
                        <p className="enquiry-subtitle">
                            Please share the initial details of your celebration. Our planning team
                            will reach out within 24 hours to begin the conversation.
                        </p>

                        <div className="contact-brand">
                            <img src="/logo-v2.png" alt="Vadhaiyaan" className="contact-logo" />
                            <p className="website-link">vadhaiyaan.in</p>
                        </div>
                    </motion.div>

                    <motion.div {...fadeIn} className="form-container">
                        <form className="editorial-form" onSubmit={(e) => { e.preventDefault(); alert('Inquiry sent successfully!'); }}>
                            <div className="form-group-gold">
                                <label>Name</label>
                                <input type="text" placeholder="Your Name" required />
                            </div>

                            <div className="form-group-gold">
                                <label>Phone</label>
                                <input type="tel" placeholder="+91 xxxxx xxxxx" required />
                            </div>

                            <div className="form-group-gold">
                                <label>Event Date</label>
                                <input type="date" required />
                            </div>

                            <div className="form-group-gold">
                                <label>Message</label>
                                <textarea rows="4" placeholder="Tell us about your dream wedding..." required></textarea>
                            </div>

                            <button type="submit" className="btn-vadhaiyaan-submit">
                                Plan My Wedding
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>

            <style jsx>{`
                .contact-v3 {
                    background-color: var(--color-bg);
                    color: var(--color-text);
                    padding-bottom: 120px;
                }

                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 40px;
                }

                .relative { position: relative; }

                /* Hero Section */
                .contact-hero {
                    padding: 180px 0 100px;
                    background-color: #FDFDFB;
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                }

                .eyebrow-gold {
                    font-family: var(--font-ui);
                    font-size: 13px;
                    letter-spacing: 0.5em;
                    color: var(--color-primary);
                    display: block;
                    margin-bottom: 25px;
                    text-transform: uppercase;
                    font-weight: 500;
                }

                .hero-title {
                    font-family: var(--font-title);
                    font-size: clamp(2.5rem, 7vw, 5rem);
                    font-weight: 600;
                    line-height: 1.1;
                    color: var(--color-primary);
                    letter-spacing: 0.02em;
                }

                .hero-title .italic { font-style: italic; color: var(--color-secondary); opacity: 1; }

                /* Connect Cards */
                .connect-grid-section {
                    padding: 60px 0;
                    margin-top: -50px;
                    position: relative;
                    z-index: 10;
                }

                .connect-masonry {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 30px;
                }

                .connect-card {
                    background: #FFFFFF;
                    padding: 45px 35px;
                    border: var(--gold-border);
                    display: flex;
                    align-items: center;
                    gap: 25px;
                    text-decoration: none;
                    color: inherit;
                    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
                    border-radius: 4px;
                }

                .connect-card:hover {
                    border-color: var(--color-secondary);
                    transform: translateY(-8px);
                    box-shadow: 0 20px 50px rgba(var(--color-primary-rgb), 0.12);
                }

                .card-icon-wrap {
                    width: 55px;
                    height: 55px;
                    border-radius: 50%;
                    background: var(--color-champagne);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--color-primary);
                    border: 1px solid rgba(212, 175, 55, 0.2);
                    transition: var(--transition-smooth);
                }

                .connect-card:hover .card-icon-wrap {
                    background: var(--maroon-gradient);
                    color: #FFFFFF;
                    transform: scale(1.1);
                }

                .card-label {
                    font-family: var(--font-ui);
                    font-size: 11px;
                    letter-spacing: 0.25em;
                    text-transform: uppercase;
                    color: var(--color-primary);
                    display: block;
                    margin-bottom: 6px;
                    font-weight: 600;
                }

                .card-value {
                    font-family: var(--font-title);
                    font-size: 20px;
                    font-weight: 500;
                    color: var(--color-text);
                    letter-spacing: 0.02em;
                }

                /* Enquiry Section */
                .enquiry-section {
                    padding: 120px 0;
                }

                .enquiry-grid {
                    display: grid;
                    grid-template-columns: 1fr 1.5fr;
                    gap: 120px;
                    align-items: flex-start;
                }

                .enquiry-title {
                    font-family: var(--font-title);
                    font-size: 48px;
                    font-weight: 600;
                    margin-bottom: 30px;
                    color: var(--color-primary);
                    letter-spacing: 0.02em;
                }

                .enquiry-subtitle {
                    font-family: var(--font-body);
                    font-size: 18px;
                    line-height: 1.9;
                    color: var(--color-text-muted);
                    margin-bottom: 50px;
                    font-weight: 300;
                    letter-spacing: 0.02em;
                }

                .contact-brand {
                    margin-top: 60px;
                }

                .contact-logo {
                    height: 80px;
                    margin-bottom: 15px;
                    filter: brightness(0.7);
                }

                .website-link {
                    font-family: var(--font-ui);
                    font-size: 14px;
                    letter-spacing: 0.3em;
                    color: var(--color-secondary);
                    text-transform: uppercase;
                    font-weight: 600;
                }

                /* Editorial Form */
                .form-container {
                    background: #FFFFFF;
                    padding: 85px;
                    border-radius: 4px;
                    box-shadow: 0 15px 50px rgba(0,0,0,0.05);
                    border: var(--gold-border);
                }

                .editorial-form {
                    display: flex;
                    flex-direction: column;
                    gap: 45px;
                }

                .form-group-gold {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .form-group-gold label {
                    font-family: var(--font-ui);
                    font-size: 11px;
                    letter-spacing: 0.25em;
                    text-transform: uppercase;
                    color: var(--color-primary);
                    font-weight: 700;
                }

                .form-group-gold input,
                .form-group-gold select,
                .form-group-gold textarea {
                    background: transparent;
                    border: none;
                    border-bottom: 1px solid rgba(var(--color-primary-rgb), 0.15);
                    padding: 15px 0;
                    font-family: var(--font-body);
                    font-size: 18px;
                    outline: none;
                    transition: border-color 0.4s ease;
                    color: var(--color-text);
                }

                .form-group-gold input:focus,
                .form-group-gold select:focus,
                .form-group-gold textarea:focus {
                    border-color: var(--color-secondary);
                }

                .btn-vadhaiyaan-submit {
                    padding: 22px;
                    background: var(--maroon-gradient);
                    color: white;
                    border: none;
                    font-family: var(--font-ui);
                    font-size: 13px;
                    letter-spacing: 0.35em;
                    text-transform: uppercase;
                    cursor: pointer;
                    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
                    margin-top: 25px;
                    font-weight: 700;
                    border-radius: 4px;
                    box-shadow: 0 10px 30px rgba(var(--color-primary-rgb), 0.3);
                }

                .btn-vadhaiyaan-submit:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 45px rgba(var(--color-primary-rgb), 0.5);
                    letter-spacing: 0.4em;
                }

                @media (max-width: 1024px) {
                    .enquiry-grid { grid-template-columns: 1fr; gap: 80px; }
                    .form-container { padding: 50px; }
                }

                @media (max-width: 768px) {
                    .contact-hero { padding: 140px 0 80px; }
                    .connect-masonry { grid-template-columns: 1fr; }
                    .form-container { padding: 40px; }
                    .contact-v3 { padding-bottom: 80px; }
                    .enquiry-title { font-size: 36px; }
                }
            `}</style>
        </main>
    );
};

export default Contact;
