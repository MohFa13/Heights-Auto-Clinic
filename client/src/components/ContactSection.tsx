import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';

const ContactSection = () => {
  const businessInfo = {
    name: "Heights Auto Clinic",
    address: "23955 W Warren St",
    city: "Dearborn Heights, MI 48127",
    phone: "(313) 333-2029",
    hours: {
      weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
      saturday: "Saturday: 9:00 AM - 3:00 PM", 
      sunday: "Sunday: Closed"
    }
  };

  const contactCards = [
    {
      icon: "fas fa-map-marker-alt",
      title: "Our Location",
      content: `${businessInfo.address}\n${businessInfo.city}`,
      action: {
        text: "Get Directions",
        href: `https://maps.google.com/?q=${encodeURIComponent(businessInfo.address + ', ' + businessInfo.city)}`,
        icon: "fas fa-external-link-alt"
      },
      bgClass: "from-automotive-blue-50 to-white",
      iconBg: "bg-automotive-blue-600",
      borderClass: "border-automotive-blue-100"
    },
    {
      icon: "fas fa-phone",
      title: "Call Us Today",
      content: "Ready to help with all your automotive needs",
      action: {
        text: businessInfo.phone,
        href: `tel:+13133332029`,
        isPhone: true
      },
      bgClass: "from-automotive-orange-50 to-white",
      iconBg: "bg-automotive-orange-500", 
      borderClass: "border-automotive-orange-100"
    },
    {
      icon: "fas fa-clock",
      title: "Business Hours",
      content: "hours",
      bgClass: "from-white to-gray-50",
      iconBg: "bg-automotive-blue-600",
      borderClass: "border-gray-100"
    }
  ];

  return (
    <section 
      id="contact" 
      className="py-24 bg-white relative overflow-hidden"
      data-testid="contact-section"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-automotive-blue-100 rounded-full animate-pulse opacity-30"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-automotive-orange-100 rounded-lg rotate-45 animate-spin opacity-20" style={{ animationDuration: '30s' }}></div>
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
            data-testid="contact-title"
          >
            Visit Our Service Center
          </h2>
          <p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            data-testid="contact-description"
          >
            Located in the heart of Dearborn Heights, we're here to serve you with convenient hours and expert automotive care.
          </p>
        </motion.div>
        
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6 mb-12 lg:mb-0">
            {contactCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                data-testid={`contact-card-${index}`}
              >
                <Card className={`service-card bg-gradient-to-br ${card.bgClass} rounded-2xl p-6 shadow-lg border ${card.borderClass}`}>
                  <CardContent className="p-0">
                    <div className="flex items-start">
                      <div className={`w-12 h-12 ${card.iconBg} rounded-xl flex items-center justify-center mr-4 flex-shrink-0 animate-pulse-glow`}>
                        <i className={`${card.icon} text-white`}></i>
                      </div>
                      <div className="flex-1">
                        <h4 
                          className="font-display font-bold text-lg text-gray-800 mb-2"
                          data-testid={`contact-card-title-${index}`}
                        >
                          {card.title}
                        </h4>
                        {card.content === 'hours' ? (
                          <div className="space-y-2" data-testid="business-hours">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Monday - Friday</span>
                              <span className="font-semibold">8:00 AM - 6:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Saturday</span>
                              <span className="font-semibold">9:00 AM - 3:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Sunday</span>
                              <span className="font-semibold text-automotive-orange-600">Closed</span>
                            </div>
                          </div>
                        ) : (
                          <>
                            {!card.action?.isPhone && (
                              <p 
                                className="text-gray-600 mb-2 whitespace-pre-line"
                                data-testid={`contact-card-content-${index}`}
                              >
                                {card.content}
                              </p>
                            )}
                            {card.action && (
                              <a 
                                href={card.action.href}
                                className={`${
                                  card.action.isPhone 
                                    ? 'text-2xl font-bold text-automotive-orange-600 hover:text-automotive-orange-700' 
                                    : 'inline-flex items-center text-automotive-blue-600 hover:text-automotive-blue-700 mt-2 font-medium'
                                }`}
                                target={card.action.href.startsWith('http') ? '_blank' : undefined}
                                rel={card.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                data-testid={`contact-card-action-${index}`}
                              >
                                {card.action.isPhone && (
                                  <p className="text-gray-600 mb-2">{card.content}</p>
                                )}
                                {card.action.icon && <i className={`${card.action.icon} mr-2`}></i>}
                                {card.action.text}
                              </a>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          
          {/* Map and CTA Section */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            {/* Google Maps Embed */}
            <div 
              className="relative rounded-2xl overflow-hidden shadow-2xl h-96 mb-8"
              data-testid="google-maps-embed"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2950.234!2d-83.2394!3d42.3172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x883b4b22a94505d3%3A0xd8a99cea761f8ed!2s23955%20W%20Warren%20St%2C%20Dearborn%20Heights%2C%20MI%2048127!5e0!3m2!1sen!2sus!4v1609459200000!5m2!1sen!2sus"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl"
                title="Heights Auto Clinic Location Map"
              />
              <div className="absolute top-4 left-4 glass-effect rounded-lg p-3">
                <div 
                  className="flex items-center text-automotive-blue-800"
                  data-testid="map-location-label"
                >
                  <i className="fas fa-map-marker-alt mr-2"></i>
                  <span className="font-semibold">Heights Auto Clinic</span>
                </div>
              </div>
            </div>
            
            {/* Quick Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div 
                className="bg-automotive-blue-600 text-white rounded-2xl p-8 text-center transform hover:scale-105 transition-transform"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                data-testid="emergency-repairs-card"
              >
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-wrench text-2xl"></i>
                </div>
                <h4 className="font-display font-bold text-xl mb-3">Emergency Repairs</h4>
                <p className="mb-6 opacity-90">Need urgent automotive service? We accept walk-ins for emergency repairs.</p>
                <a 
                  href="tel:+13133332029" 
                  className="bg-white text-automotive-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  data-testid="button-emergency-service"
                >
                  Call for Emergency Service
                </a>
              </motion.div>
              
              <motion.div 
                className="bg-automotive-orange-500 text-white rounded-2xl p-8 text-center transform hover:scale-105 transition-transform"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
                data-testid="schedule-service-card"
              >
                <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-calendar-check text-2xl"></i>
                </div>
                <h4 className="font-display font-bold text-xl mb-3">Schedule Service</h4>
                <p className="mb-6 opacity-90">Book your appointment for routine maintenance or major repairs.</p>
                <button 
                  className="bg-white text-automotive-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  data-testid="button-schedule-appointment"
                >
                  Schedule Appointment
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
