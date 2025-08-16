import React from 'react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer 
      className="bg-gray-900 text-white py-12"
      data-testid="footer-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div data-testid="footer-company-info">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-automotive-blue-600 rounded-lg flex items-center justify-center mr-3">
                <i className="fas fa-car text-white"></i>
              </div>
              <span 
                className="font-display font-bold text-xl"
                data-testid="footer-company-name"
              >
                Heights Auto Clinic
              </span>
            </div>
            <p 
              className="text-gray-400 mb-4"
              data-testid="footer-company-description"
            >
              Professional automotive repair and maintenance serving Dearborn Heights since 1986.
            </p>
            <div className="text-sm text-gray-400">
              <p data-testid="footer-business-address">
                23955 W Warren St<br />
                Dearborn Heights, MI 48127
              </p>
              <p 
                className="mt-2"
                data-testid="footer-business-phone"
              >
                Phone: (313) 333-2029
              </p>
            </div>
          </div>
          
          {/* Quick Links */}
          <div data-testid="footer-services-links">
            <h4 className="font-display font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors text-left"
                  data-testid="footer-link-general-repair"
                >
                  General Auto Repair
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors text-left"
                  data-testid="footer-link-maintenance"
                >
                  Maintenance Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="hover:text-white transition-colors text-left"
                  data-testid="footer-link-all-vehicles"
                >
                  All Vehicle Types
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-white transition-colors text-left"
                  data-testid="footer-link-emergency"
                >
                  Emergency Repairs
                </button>
              </li>
            </ul>
          </div>
          
          {/* Business Hours */}
          <div data-testid="footer-business-hours">
            <h4 className="font-display font-bold text-lg mb-4">Business Hours</h4>
            <div className="space-y-2 text-gray-400">
              <div className="flex justify-between">
                <span>Mon - Fri</span>
                <span>8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>9:00 AM - 3:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p 
            className="text-gray-400 text-sm"
            data-testid="footer-copyright"
          >
            © 2024 Heights Auto Clinic. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span 
              className="text-gray-400 text-sm"
              data-testid="footer-serving-area"
            >
              Proudly serving Dearborn Heights, MI
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
