import React, { useState, useEffect } from 'react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'
      }`}
      data-testid="navigation-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer" 
              onClick={() => scrollToSection('home')}
              data-testid="logo-heights-auto-clinic"
            >
              <div className="w-10 h-10 bg-automotive-blue-600 rounded-lg flex items-center justify-center mr-3">
                <i className="fas fa-car text-white text-lg"></i>
              </div>
              <span className="font-display font-bold text-xl text-automotive-blue-800">
                Heights Auto Clinic
              </span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-700 hover:text-automotive-blue-600 transition-colors font-medium"
                data-testid="nav-link-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-gray-700 hover:text-automotive-blue-600 transition-colors font-medium"
                data-testid="nav-link-services"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-automotive-blue-600 transition-colors font-medium"
                data-testid="nav-link-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-automotive-blue-600 transition-colors font-medium"
                data-testid="nav-link-contact"
              >
                Contact
              </button>
              <a 
                href="tel:+13133332029" 
                className="bg-automotive-orange-500 text-white px-4 py-2 rounded-lg hover:bg-automotive-orange-600 transition-colors font-medium"
                data-testid="button-call-now"
              >
                <i className="fas fa-phone mr-2"></i>Call Now
              </a>
            </div>
          </div>
          
          <div className="md:hidden">
            <button 
              className="text-gray-700 hover:text-automotive-blue-600"
              data-testid="button-mobile-menu"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
