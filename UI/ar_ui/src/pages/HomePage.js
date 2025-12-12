import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import Service from '../components/Service';
import Feature from '../components/Feature';
import Portfolio from '../components/Portfolio';
import Testimonial from '../components/Testimonial';
import Team from '../components/Team';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <div>
            <Header />
            <HeroSection />
            <AboutSection />
            {/* <Feature/> */}
            <Service />
            <Portfolio />
            {/* <Team /> */}
            <Testimonial />
            <Contact />
            <Footer />
        </div>
    );
};

export default HomePage;
