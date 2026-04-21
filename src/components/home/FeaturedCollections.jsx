import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const collections = [
  {
    id: "deeksha",
    title: "Deeksha & Kushagra",
    subtitle: "A Beautiful Celebration",
    image: "/470154861_18371398939112437_2697555250665180813_n.jpg",
    link: "/gallery?category=Deeksha+%26+Kushagra",
  },
  {
    id: "sonakshi",
    title: "Sonakshi & Kshittij",
    subtitle: "A Story of Love and Joy",
    image: "/452903497_2119676088407475_4384467762285335571_n.jpg",
    link: "/gallery?category=Sonakshi+%26+Kshittij",
  },
  {
    id: "shubham",
    title: "Shubham & Ishita",
    subtitle: "Their Magical Moments",
    image: "/484488840_18037050605564205_5394644201295843721_n.jpg",
    link: "/gallery?category=Shubham+%26+Ishita",
  },
  {
    id: "mayank",
    title: "Mayank & Nupur",
    subtitle: "Crafting Beautiful Memories",
    image: "/470202468_18476691715015732_5802110570547050763_n.jpg",
    link: "/gallery?category=Mayank+%26+Nupur",
  },
  {
  id: "govind",
  title: "Govind & Neha",
  subtitle: "A Timeless Celebration of Love",
  image: "/461770521_499055942957831_1841786193369063188_n.jpg",
  link: "/gallery?category=Govind+%26+Neha",
},
];

const FeaturedCollections = () => {
  return (
    <section className="featured-collections">
      <div className="container">
        <div className="section-header">
          <div className="header-left">
            <span className="eyebrow">REAL WEDDINGS</span>
            <h2 className="title-creative">Our Clients</h2>
          </div>
          <div className="header-right">
            <Link to="/gallery" className="view-all-link">
              EXPLORE FULL GALLERY <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="collections-slider-wrapper">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="collections-swiper"
          >
            {collections.map((item, index) => (
              <SwiperSlide key={item.id}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                  className="collection-card"
                >
                  <Link to={item.link} className="card-link">
                    <div className="image-wrapper">
                      <img src={item.image} alt={item.title} className="collection-img" />
                      <div className="card-overlay"></div>
                    </div>

                    <div className="card-content">
                      <div className="category-tag">
                        <Heart size={12} fill="currentColor" />
                        <span>CLIENT STORY</span>
                      </div>
                      <h3 className="card-title">{item.title}</h3>
                      <p className="card-subtitle">{item.subtitle}</p>

                      <div className="card-footer">
                        <span className="discover-text">VIEW GALLERY</span>
                        <div className="footer-line"></div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
