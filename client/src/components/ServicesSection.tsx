import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      icon: "fas fa-wrench",
      title: "General Auto Repair",
      description: "Complete diagnostic and repair services for all automotive systems including engine, transmission, and electrical.",
      features: [
        "Engine Diagnostics & Repair",
        "Transmission Service", 
        "Electrical System Repair"
      ],
      bgClass: "from-white to-gray-50",
      iconBg: "bg-automotive-blue-100",
      iconColor: "text-automotive-blue-600",
      buttonClass: "bg-automotive-blue-600 hover:bg-automotive-blue-700",
      checkColor: "text-automotive-blue-500"
    },
    {
      id: 2,
      icon: "fas fa-oil-can",
      title: "Maintenance Services", 
      description: "Regular maintenance to keep your vehicle running smoothly and prevent costly repairs down the road.",
      features: [
        "Oil Changes & Filter Replacement",
        "Brake Service & Inspection",
        "Tire Rotation & Alignment"
      ],
      bgClass: "from-automotive-orange-50 to-white",
      iconBg: "bg-automotive-orange-100",
      iconColor: "text-automotive-orange-600",
      buttonClass: "bg-automotive-orange-500 hover:bg-automotive-orange-600",
      checkColor: "text-automotive-orange-500"
    },
    {
      id: 3,
      icon: "fas fa-car",
      title: "All Vehicle Types",
      description: "Expert service for domestic and foreign vehicles, from economy cars to luxury vehicles and SUVs.",
      features: [
        "Domestic Vehicles",
        "Foreign Import Specialists", 
        "Luxury & Performance Cars"
      ],
      bgClass: "from-white to-gray-50",
      iconBg: "bg-automotive-blue-100",
      iconColor: "text-automotive-blue-600",
      buttonClass: "bg-automotive-blue-600 hover:bg-automotive-blue-700",
      checkColor: "text-automotive-blue-500"
    }
  ];

  const features = [
    {
      icon: "fas fa-clock",
      title: "Same Day Service",
      description: "Quick turnaround for most repairs and maintenance services",
      bgClass: "from-automotive-blue-50 to-white",
      iconBg: "bg-automotive-blue-600"
    },
    {
      icon: "fas fa-walking",
      title: "Walk-Ins Welcome", 
      description: "No appointment necessary for most services",
      bgClass: "from-automotive-orange-50 to-white",
      iconBg: "bg-automotive-orange-500"
    },
    {
      icon: "fas fa-dollar-sign",
      title: "Affordable Pricing",
      description: "Competitive rates with transparent, upfront pricing", 
      bgClass: "from-automotive-blue-50 to-white",
      iconBg: "bg-automotive-blue-600"
    }
  ];

  return (
    <section 
      id="services" 
      className="py-24 bg-white relative overflow-hidden"
      data-testid="services-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-automotive-blue-600 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-automotive-orange-500 rounded-lg rotate-45 animate-spin" style={{ animationDuration: '20s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 
            className="text-4xl md:text-5xl font-display font-bold text-automotive-blue-800 mb-6"
            data-testid="services-title"
          >
            Professional Auto Services
          </h2>
          <p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            data-testid="services-description"
          >
            Comprehensive automotive repair and maintenance services for all vehicle types. Same-day service available with expert technicians.
          </p>
        </motion.div>
        
        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              data-testid={`service-card-${service.id}`}
            >
              <Card className={`service-card bg-gradient-to-br ${service.bgClass} rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100`}>
                <CardContent className="p-0">
                  <div className="mb-6">
                    <div className={`w-16 h-16 ${service.iconBg} rounded-2xl flex items-center justify-center mb-4 transform hover:rotate-12 transition-transform`}>
                      <i className={`${service.icon} ${service.iconColor} text-2xl`}></i>
                    </div>
                    <h3 
                      className="text-2xl font-display font-bold text-gray-800 mb-3"
                      data-testid={`service-title-${service.id}`}
                    >
                      {service.title}
                    </h3>
                    <p 
                      className="text-gray-600 leading-relaxed"
                      data-testid={`service-description-${service.id}`}
                    >
                      {service.description}
                    </p>
                  </div>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div 
                        key={featureIndex}
                        className="flex items-center text-sm text-gray-500"
                        data-testid={`service-feature-${service.id}-${featureIndex}`}
                      >
                        <i className={`fas fa-check ${service.checkColor} mr-2`}></i>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <button 
                    className={`w-full ${service.buttonClass} text-white py-3 rounded-lg transition-colors font-semibold`}
                    data-testid={`service-button-${service.id}`}
                  >
                    {service.id === 2 ? 'Schedule Service' : service.id === 3 ? 'Get Quote' : 'Learn More'}
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* Features Row */}
        <motion.div 
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`text-center p-6 rounded-xl bg-gradient-to-br ${feature.bgClass}`}
              data-testid={`feature-card-${index}`}
            >
              <div className={`w-12 h-12 ${feature.iconBg} rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow`}>
                <i className={`${feature.icon} text-white`}></i>
              </div>
              <h4 
                className="font-display font-bold text-lg text-gray-800 mb-2"
                data-testid={`feature-title-${index}`}
              >
                {feature.title}
              </h4>
              <p 
                className="text-gray-600 text-sm"
                data-testid={`feature-description-${index}`}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
