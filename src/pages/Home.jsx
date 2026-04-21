import React from 'react';
import Hero from '../components/home/Hero';
import AboutV2 from '../components/home/AboutV2';
import FeaturedCollections from '../components/home/FeaturedCollections';
import ProcessTimeline from '../components/home/ProcessTimeline';
import VenueBookings from '../components/home/VenueBookings';
import DecorationSections from '../components/home/DecorationSections';
import YoutubeTeasers from '../components/home/YoutubeTeasers';
import HospitalityServices from '../components/home/HospitalityServices';

import PricingCards from '../components/home/PricingCards';

import WhyVadhaiyaan from '../components/home/WhyVadhaiyaan';
import TestimonialsSlider from '../components/home/TestimonialsSlider';

import CtaBanner from '../components/home/CtaBanner';

const Home = () => {
    return (
        <main className="home-page theme-luxury">
            <Hero />
            <AboutV2 />
            <FeaturedCollections />
            <ProcessTimeline />
            <VenueBookings />
            <DecorationSections />
            <YoutubeTeasers />
            <HospitalityServices />
            <PricingCards />
            <WhyVadhaiyaan />
            <TestimonialsSlider />
            <CtaBanner />
        </main>
    );
};

export default Home;
