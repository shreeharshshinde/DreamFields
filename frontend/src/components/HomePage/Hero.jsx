import React from 'react';

import '../Style/main.css';
import heroBgLight from '../../assets/img/hero-bg-light.webp'; // Update path as necessary
import heroServicesImg from '../../assets/img/hero-services-img.webp'; // Update path as necessary


const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={heroBgLight} alt="Hero Background" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"></div>
      </div>

      <div className="container relative z-10 px-4 text-center">
        <div className="flex flex-col items-center justify-center space-y-8">

          {/* Main Title */}
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-text-main leading-tight" data-aos="fade-up">
            Welcome to <span className="text-secondary drop-shadow-sm">DreamFields</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-text-muted max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            Unleash your potential and explore your true interests with our interactive career discovery platform.
          </p>

          {/* Visual Divider/Image */}
          <div data-aos="zoom-out" data-aos-delay="300" className="relative w-full max-w-4xl mx-auto my-8">
            <img
              src={heroServicesImg}
              className="w-full h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              alt="DreamFields Services"
            />
          </div>


          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6" data-aos="fade-up" data-aos-delay="200">
            <a href="/dashboard" className="btn-primary text-lg px-10 py-4 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all">
              Get Started
            </a>
            <a
              href="https://www.youtube.com/watch?v=laM9Jxmzs9E"
              className="group flex items-center space-x-3 text-text-main font-semibold hover:text-primary transition-colors cursor-pointer glightbox"
            >
              <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all border border-gray-100">
                <i className="bi bi-play-fill text-2xl ml-1"></i>
              </div>
              <span className="text-lg">Watch Video</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
