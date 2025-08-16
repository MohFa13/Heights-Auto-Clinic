import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Car3DProps {
  className?: string;
}

const Car3D: React.FC<Car3DProps> = ({ className = '' }) => {
  const [isRotating, setIsRotating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const carRef = useRef<HTMLDivElement>(null);

  const toggleRotation = () => {
    setIsRotating(!isRotating);
  };

  return (
    <div className={`perspective-1000 ${className}`}>
      <div className="relative">
        <motion.div
          ref={carRef}
          className={`interactive-car car-3d mx-auto cursor-pointer ${
            isRotating ? 'rotating' : ''
          }`}
          onClick={toggleRotation}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          data-testid="car-3d-model"
        >
          <img 
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
            alt="Professional 3D rendered modern sedan car model showcasing automotive excellence" 
            className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl animate-pulse-glow"
            loading="lazy"
          />
        </motion.div>
        
        {/* 3D Control Indicators */}
        <motion.div 
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 glass-effect rounded-full px-4 py-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          data-testid="car-interaction-indicator"
        >
          <div className="flex items-center space-x-2 text-automotive-blue-600">
            <i className="fas fa-mouse-pointer animate-bounce-gentle text-sm"></i>
            <span className="text-sm font-medium">
              {isRotating ? 'Click to stop' : 'Click to interact'}
            </span>
          </div>
        </motion.div>
        
        {/* Floating Info Cards */}
        <motion.div 
          className="absolute -top-4 -right-4 glass-effect rounded-lg p-3 animate-float"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          data-testid="stat-years-experience"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-automotive-blue-600 stats-counter">35+</div>
            <div className="text-xs text-gray-600">Years Experience</div>
          </div>
        </motion.div>
        
        <motion.div 
          className="absolute -bottom-6 -left-4 glass-effect rounded-lg p-3 animate-float"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          style={{ animationDelay: '1.5s' }}
          data-testid="stat-satisfaction"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-automotive-orange-500 stats-counter">100%</div>
            <div className="text-xs text-gray-600">Satisfaction</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Car3D;
