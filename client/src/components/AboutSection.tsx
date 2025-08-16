import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const features = [
    {
      icon: "fas fa-award",
      title: "Expert Technicians",
      description: "ASE-certified mechanics with decades of experience in automotive repair and diagnostics.",
      bgColor: "bg-automotive-blue-600"
    },
    {
      icon: "fas fa-handshake", 
      title: "Community Focused",
      description: "Proudly serving Dearborn Heights and surrounding communities with personalized service.",
      bgColor: "bg-automotive-orange-500"
    },
    {
      icon: "fas fa-tools",
      title: "Modern Equipment", 
      description: "State-of-the-art diagnostic tools and equipment for accurate, efficient service.",
      bgColor: "bg-automotive-blue-600"
    }
  ];

  return (
    <section 
      id="about" 
      className="py-24 bg-gradient-to-br from-automotive-blue-50 to-white relative overflow-hidden"
      data-testid="about-section"
    >
      {/* 3D Background Elements */}
      <div className="absolute inset-0">
        <div className="geometric-shape absolute top-20 right-20 w-40 h-40 rounded-full opacity-10 animate-rotate-3d"></div>
        <div className="geometric-shape absolute bottom-32 left-16 w-32 h-32 rounded-lg opacity-15 animate-float"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="mb-12 lg:mb-0"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-testid="about-content"
          >
            <h2 
              className="text-4xl md:text-5xl font-display font-bold text-automotive-blue-800 mb-6"
              data-testid="about-title"
            >
              35+ Years of Automotive Excellence
            </h2>
            <p 
              className="text-xl text-gray-600 mb-8 leading-relaxed"
              data-testid="about-description"
            >
              Heights Auto Clinic has been serving the Dearborn Heights community since 1986. Our commitment to quality service, honest pricing, and customer satisfaction has made us a trusted name in automotive repair.
            </p>
            
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  data-testid={`about-feature-${index}`}
                >
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mr-4 flex-shrink-0 transform hover:rotate-12 transition-transform`}>
                    <i className={`${feature.icon} text-white`}></i>
                  </div>
                  <div>
                    <h4 
                      className="font-display font-bold text-lg text-gray-800 mb-2"
                      data-testid={`about-feature-title-${index}`}
                    >
                      {feature.title}
                    </h4>
                    <p 
                      className="text-gray-600"
                      data-testid={`about-feature-description-${index}`}
                    >
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-automotive-blue-600 text-white px-6 py-3 rounded-lg hover:bg-automotive-blue-700 transition-colors font-semibold text-center"
                data-testid="button-visit-shop"
              >
                <i className="fas fa-map-marker-alt mr-2"></i>Visit Our Shop
              </button>
              <a 
                href="tel:+13133332029" 
                className="border-2 border-automotive-orange-500 text-automotive-orange-600 px-6 py-3 rounded-lg hover:bg-automotive-orange-500 hover:text-white transition-all font-semibold text-center"
                data-testid="button-call-today"
              >
                <i className="fas fa-phone mr-2"></i>Call Today
              </a>
            </motion.div>
          </motion.div>
          
          {/* Right Content - Stats & Visual */}
          <motion.div 
            className="perspective-1000"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="relative" data-testid="about-visual">
              <img 
                src="https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600&q=80" 
                alt="Professional automotive service bay with experienced mechanics working on vehicles" 
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              
              {/* Floating Stats Cards */}
              <motion.div 
                className="absolute -top-6 -left-6 bg-white rounded-xl p-4 shadow-lg animate-float"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                viewport={{ once: true }}
                data-testid="stat-years-business"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-automotive-blue-600 stats-counter">35+</div>
                  <div className="text-sm text-gray-600">Years in Business</div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-lg animate-float"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                viewport={{ once: true }}
                style={{ animationDelay: '1s' }}
                data-testid="stat-happy-customers"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-automotive-orange-500 stats-counter">1000+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute top-1/2 -right-8 bg-white rounded-xl p-4 shadow-lg animate-float"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
                viewport={{ once: true }}
                style={{ animationDelay: '2s' }}
                data-testid="stat-star-rating"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-automotive-blue-600 stats-counter">5.0</div>
                  <div className="text-sm text-gray-600">Star Rating</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
