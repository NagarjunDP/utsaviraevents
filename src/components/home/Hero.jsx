import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Instagram } from "lucide-react";

const Hero = () => {
  const { scrollY } = useScroll();
  const [videoReady, setVideoReady] = useState(false);
  const iframeRef = useRef(null);

  // Preconnect to Vimeo as early as possible
  useEffect(() => {
    const hosts = [
      { href: "https://player.vimeo.com" },
      { href: "https://f.vimeocdn.com", crossorigin: true },
      { href: "https://fresnel.vimeocdn.com", crossorigin: true },
      { href: "https://i.vimeocdn.com", crossorigin: true },
    ];
    hosts.forEach(({ href, crossorigin }) => {
      const pc = document.createElement("link");
      pc.rel = "preconnect";
      pc.href = href;
      if (crossorigin) pc.crossOrigin = "anonymous";
      document.head.appendChild(pc);

      const dn = document.createElement("link");
      dn.rel = "dns-prefetch";
      dn.href = href;
      document.head.appendChild(dn);
    });
  }, []);

  // Smart Vimeo Listener to know when the video has EXACTLY started playing
  useEffect(() => {
    const handleMessage = (event) => {
      if (event.origin !== "https://player.vimeo.com") return;
      try {
        const data = JSON.parse(event.data);
        if (data.event === "ready" && iframeRef.current) {
          iframeRef.current.contentWindow.postMessage(
            JSON.stringify({ method: "addEventListener", value: "play" }),
            "*"
          );
        }
        if (data.event === "play") {
          // Add a tiny delay to ensure the first frame is fully painted, then crossfade
          setTimeout(() => setVideoReady(true), 300);
        }
      } catch (e) {}
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const y = useTransform(scrollY, [0, 500], [0, 100]);

  return (
    <section className="hero-creative">
      {/* ─── Cinematic Video Background ─── */}
      <motion.div className="hero-background" style={{ y }}>
        <div
          className="hero-video-container"
          style={{ background: "#050203", overflow: 'hidden' }}
        >
          {/* Creative Ken Burns Effect on Poster while iframe buffers */}
          <motion.div 
            initial={{ scale: 1 }}
            animate={{ scale: 1.15 }}
            transition={{
              duration: 25,
              ease: "linear",
              repeat: Infinity,
              repeatType: "reverse"
            }}
            style={{ 
              position: 'absolute', 
              inset: 0, 
              width: "100%",
              height: "100%",
              backgroundImage: "url('/wedding1.jpeg')", 
              backgroundSize: 'cover', 
              backgroundPosition: 'center', 
              zIndex: 1,
              pointerEvents: 'none',
              filter: videoReady ? "brightness(0.3) blur(10px)" : "brightness(0.85)"
            }} 
          />
          
          {/* The true video iframe */}
          <motion.iframe
            ref={iframeRef}
            src="https://player.vimeo.com/video/1098417609?background=1&autoplay=1&loop=1&muted=1&autopause=0&quality=1080p&h=b22408b8ec&api=1"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="hero-vimeo-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: videoReady ? 1 : 0 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            style={{ position: 'relative', zIndex: 2 }}
            title="Vadhaiyaan Hero Video"
          />
        </div>
        <div className="hero-vignette" style={{ zIndex: 3 }} />
      </motion.div>

      {/* ─── Brand Sidebar ─── */}
      <div className="brand-sidebar desktop-only">
        <div className="sidebar-line"></div>
        <div className="sidebar-text">VADHAIYAAN</div>
        <div className="sidebar-socials">
          <a href="https://www.instagram.com/vadhaiyaan/">
            <Instagram size={18} />
          </a>
        </div>
      </div>

      {/* ─── Hero Text ─── */}
      <div className="container hero-inner">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="content-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="brand-eyebrow"
          >
            ESTABLISHED IN LUXURY
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="hero-display-title"
          >
            Making your happily <br />
            ever after <span className="text-glow">'MAGICAL'</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="hero-cta-group"
          >
            <Link to="/contact" className="btn-plan-now">
              <span className="btn-label">PLAN NOW</span>
              <div className="shimmer-effect"></div>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
