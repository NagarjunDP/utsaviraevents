import React from 'react';
import { motion } from 'framer-motion';

const AboutV2 = () => {
    return (
        <div className="about-v2-container">
            <section className="about-vadhaiyaan">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        className="about-trust-content"
                    >
                        <div className="about-logo-header">
                            <img src="/logo.png" alt="Vadhaiyaan Logo" className="brand-logo-main" />
                        </div>

                        <div className="trust-badge-header">
                            <div className="badge-icon">10+</div>
                            <span className="badge-sub">YEARS OF EXCELLENCE</span>
                        </div>

                        <span className="section-label">THE VADHAIYAAN STORY</span>
                        <h2 className="section-title">A Vision for <br /><span className="italic">Perfect</span> <span className="white-text">Celebrations</span></h2>

                        <div className="about-text-wrapper">
                            <p className="about-text">
                                A <span className="highlight-gold">Wedding</span> is one of the most significant moments of one’s life. We are committed to making it truly unforgettable. We work closely with our clients and provide them exactly what they need.
                            </p>

                            <p className="about-text">
                                From initial concept to the final grand execution, every celebration is curated with precision. Our team specializes in turning your vision into reality, ensuring every detail is beautifully crafted and impeccably executed.
                            </p>
                        </div>

                        <div className="about-signature-centered">
                            <p className="signature-text-small">Crafting Your Dream Event</p>
                            <div className="gold-accent-blur"></div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <style jsx>{`
                .about-v2-container {
                    background-color: var(--color-primary);
                    background-image: 
                        radial-gradient(circle at 15% 25%, rgba(212, 175, 55, 0.08) 0%, transparent 40%),
                        radial-gradient(circle at 85% 75%, rgba(212, 175, 55, 0.08) 0%, transparent 40%);
                    color: #FFFFFF !important;
                    padding: 6rem 1.5rem;
                    position: relative;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 80vh;
                }

                .about-logo-header {
                    margin-bottom: 30px;
                    display: flex;
                    justify-content: center;
                }

                .brand-logo-main {
                    height: 180px;
                    width: auto;
                    filter: brightness(0) saturate(100%) invert(80%) sepia(85%) hue-rotate(10deg) brightness(110%) contrast(105%);
                    opacity: 1;
                }

                .container {
                    max-width: 900px;
                    margin: 0 auto;
                    padding: 0 40px;
                }

                .about-trust-content {
                    text-align: center;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }

                .trust-badge-header {
                    margin-bottom: 25px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 5px;
                }

                .badge-icon {
                    font-family: var(--font-title);
                    font-size: 36px;
                    color: var(--color-secondary);
                    line-height: 1;
                    font-weight: 700;
                    border: 1px solid rgba(212, 175, 55, 0.3);
                    padding: 8px 18px;
                    border-radius: 4px;
                }

                .badge-sub {
                    font-family: var(--font-ui);
                    font-size: 9px;
                    letter-spacing: 0.3em;
                    color: rgba(255, 255, 255, 0.8) !important;
                    font-weight: 600;
                }

                .section-label {
                    display: block;
                    font-family: var(--font-ui);
                    font-size: 12px;
                    letter-spacing: 0.6em;
                    color: var(--color-secondary);
                    margin-bottom: 15px;
                    text-transform: uppercase;
                    font-weight: 600;
                }

                .section-title {
                    font-family: var(--font-title);
                    font-size: clamp(1.8rem, 4vw, 3rem);
                    color: #FFFFFF !important;
                    margin-bottom: 20px;
                    line-height: 1.1;
                    letter-spacing: 0.02em;
                    font-weight: 600;
                }

                .section-title .white-text {
                    color: #FFFFFF !important;
                }

                .section-title .italic {
                    font-style: italic;
                    color: var(--color-secondary);
                }

                .about-text-wrapper {
                    max-width: 650px;
                }

                .about-text {
                    font-family: var(--font-body);
                    font-size: clamp(1rem, 1.6vw, 1.1rem);
                    line-height: 1.7;
                    color: rgba(255, 255, 255, 0.95) !important;
                    margin-bottom: 20px;
                    font-weight: 300;
                    letter-spacing: 0.02em;
                }

                .highlight-gold {
                    color: var(--color-secondary);
                    font-weight: 600;
                    font-family: var(--font-title);
                    font-style: italic;
                }

                .about-signature-centered {
                    margin-top: 40px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 12px;
                    position: relative;
                }

                .signature-text-small {
                    font-family: var(--font-display, serif);
                    font-size: clamp(1.2rem, 3vw, 24px);
                    font-style: italic;
                    color: var(--color-secondary);
                    margin: 0;
                    font-weight: 400;
                }

                .gold-accent-blur {
                    position: absolute;
                    bottom: -20px;
                    width: 180px;
                    height: 80px;
                    background: radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%);
                    z-index: -1;
                    filter: blur(40px);
                }

                @media (max-width: 768px) {
                    .about-v2-container { padding: 40px 0; }
                    .brand-logo-main { height: 110px; margin-bottom: -10px; }
                    .badge-icon { font-size: 28px; padding: 6px 14px; margin-bottom: 2px; }
                    .section-label { font-size: 10px; margin-bottom: 10px; letter-spacing: 0.4em; }
                    .section-title { font-size: 2.2rem; margin-bottom: 25px;}
                    .about-text { font-size: 15px; margin-bottom: 15px; }
                    .about-signature-centered { margin-top: 30px; }
                }
            `}</style>
        </div>
    );
};

export default AboutV2;
