import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Car3DWireframe from './Car3DWireframe';
import BookingModal from './BookingModal';

const HeroSection = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openBookingModal = () => {
    setIsBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      data-testid="hero-section"
    >
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="geometric-shape absolute top-20 left-10 w-20 h-20 rounded-lg animate-float opacity-20"></div>
        <div className="geometric-shape absolute top-40 right-20 w-16 h-16 rounded-full animate-bounce-gentle opacity-30" style={{ animationDelay: '1s' }}></div>
        <div className="geometric-shape absolute bottom-32 left-1/4 w-12 h-12 rounded-lg animate-float opacity-25" style={{ animationDelay: '2s' }}></div>
        <div className="geometric-shape absolute bottom-20 right-1/3 w-24 h-24 rounded-full animate-rotate-3d opacity-15"></div>
      </div>
      
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-br from-automotive-blue-50 to-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=800&q=80" 
          alt="Modern automotive service garage interior with professional equipment" 
          className="w-full h-full object-cover opacity-10"
          loading="eager"
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            className="text-center lg:text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            data-testid="hero-content"
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-display font-bold text-automotive-blue-800 mb-6 text-shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              data-testid="hero-title"
            >
              Professional Auto Repair
              <span className="block text-automotive-orange-500">You Can Trust</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-600 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              data-testid="hero-description"
            >
              Expert automotive service in Dearborn Heights since 1986. We provide reliable, affordable auto repair for all vehicle types with same-day service and walk-ins welcome.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <button 
                onClick={openBookingModal}
                className="bg-automotive-blue-600 text-white px-8 py-4 rounded-xl hover:bg-automotive-blue-700 transition-all transform hover:scale-105 font-semibold text-lg shadow-lg"
                data-testid="button-schedule-service"
              >
                <i className="fas fa-calendar-check mr-2"></i>Schedule Service
              </button>
              <a 
                href="tel:+13133332029" 
                className="border-2 border-automotive-orange-500 text-automotive-orange-600 px-8 py-4 rounded-xl hover:bg-automotive-orange-500 hover:text-white transition-all font-semibold text-lg"
                data-testid="button-call-phone"
              >
                <i className="fas fa-phone mr-2"></i>(313) 333-2029
              </a>
            </motion.div>
            
            {/* Trust Indicators */}
            <motion.div 
              className="flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-600"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              data-testid="trust-indicators"
            >
              <div className="flex items-center" data-testid="rating-indicator">
                <i className="fas fa-star text-yellow-400 mr-1"></i>
                <span className="font-semibold">5.0</span> Rating
              </div>
              <div className="flex items-center" data-testid="reviews-indicator">
                <i className="fas fa-users text-automotive-blue-500 mr-1"></i>
                <span className="font-semibold">25+</span> Reviews
              </div>
              <div className="flex items-center" data-testid="experience-indicator">
                <i className="fas fa-wrench text-automotive-orange-500 mr-1"></i>
                <span className="font-semibold">35+</span> Years
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Content - Interactive 3D Car */}
          <motion.div 
            className="mt-12 lg:mt-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <Car3DWireframe />
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        data-testid="scroll-indicator"
      >
        <div className="w-6 h-10 border-2 border-automotive-blue-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-automotive-blue-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </motion.div>

      {/* Booking Modal */}
      <BookingModal isOpen={isBookingModalOpen} onClose={closeBookingModal} />
    </section>
  );
};

export default HeroSection;
