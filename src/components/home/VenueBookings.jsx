import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Award } from 'lucide-react';

const destinations = [
  "Delhi", "Udaipur", "Goa", "Jaipur", "Mumbai", "Jim Corbett", "Mussoorie",
  "Jodhpur", "Chandigarh", "Bangalore", "Noida", "Gurgaon", "Pune", "Hyderabad"
];

const VenueBookings = () => {
  // Triple the list for a seamless infinite loop
  const displayDestinations = [...destinations, ...destinations, ...destinations];

  return (
    <section className="venue-ticker-section">
      <div className="ticker-container">
        {/* Upper Trust Strip */}
        <div className="trust-strip">
          <div className="trust-item">
            <Award size={14} className="trust-icon" />
            <span>PAN INDIA PREMIER PARTNER</span>
          </div>
          <div className="trust-divider"></div>
          <div className="trust-item">
            <Star size={14} className="trust-icon" />
            <span>1200+ LUXURY WEDDINGS MANAGED</span>
          </div>
        </div>

        {/* Main Infinite Slider */}
        <div className="ticker-wrapper">
          <motion.div
            className="ticker-track"
            animate={{ x: [0, -1400] }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {displayDestinations.map((city, index) => (
              <div key={index} className="ticker-item">
                <MapPin size={14} className="city-icon" />
                <span className="city-name">{city}</span>
                <span className="bullet">·</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Destination Wedding Experts Label */}
        <div className="destination-label">
          <span className="destination-line" />
          <span className="destination-text">Destination Wedding Experts</span>
          <span className="destination-line" />
        </div>

        {/* Bottom Decorative Line */}
        <div className="gold-trim"></div>
      </div>
    </section>
  );
};

export default VenueBookings;
