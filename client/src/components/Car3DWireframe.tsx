import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Car3DWireframeProps {
  className?: string;
}

const Car3DWireframe: React.FC<Car3DWireframeProps> = ({ className = '' }) => {
  const [isRotating, setIsRotating] = useState(false);

  const toggleRotation = () => {
    setIsRotating(!isRotating);
  };

  return (
    <div className={`perspective-1000 ${className}`}>
      <motion.div
        className={`interactive-car mx-auto cursor-pointer ${
          isRotating ? 'rotating' : ''
        }`}
        onClick={toggleRotation}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        data-testid="car-3d-wireframe"
      >
        <svg
          width="400"
          height="240"
          viewBox="0 0 400 240"
          className="w-full max-w-lg mx-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Car Body - Main Structure */}
          <g stroke="white" strokeWidth="2" fill="none">
            {/* Bottom chassis */}
            <path d="M50 180 L350 180 L340 200 L60 200 Z" />
            
            {/* Main body */}
            <path d="M70 120 L330 120 L330 180 L70 180 Z" />
            
            {/* Roof */}
            <path d="M120 80 L280 80 L300 120 L100 120 Z" />
            
            {/* Windshield */}
            <path d="M120 80 L100 120" />
            <path d="M280 80 L300 120" />
            
            {/* Side windows */}
            <path d="M140 85 L140 115" />
            <path d="M200 80 L200 120" />
            <path d="M260 85 L260 115" />
            
            {/* Front grille */}
            <path d="M70 120 L70 160" />
            <path d="M75 130 L75 150" />
            <path d="M80 135 L80 145" />
            
            {/* Rear */}
            <path d="M330 120 L330 160" />
            <path d="M325 130 L325 150" />
            <path d="M320 135 L320 145" />
            
            {/* Wheels */}
            <circle cx="120" cy="190" r="25" />
            <circle cx="120" cy="190" r="15" />
            <circle cx="280" cy="190" r="25" />
            <circle cx="280" cy="190" r="15" />
            
            {/* Wheel details */}
            <path d="M105 190 L135 190" />
            <path d="M120 175 L120 205" />
            <path d="M265 190 L295 190" />
            <path d="M280 175 L280 205" />
            
            {/* Headlights */}
            <circle cx="60" cy="140" r="8" />
            <circle cx="60" cy="160" r="8" />
            
            {/* Taillights */}
            <circle cx="340" cy="140" r="6" />
            <circle cx="340" cy="160" r="6" />
            
            {/* Door handles */}
            <circle cx="160" cy="150" r="3" />
            <circle cx="240" cy="150" r="3" />
            
            {/* Side mirrors */}
            <path d="M100 110 L90 105" />
            <path d="M300 110 L310 105" />
            
            {/* 3D depth lines */}
            <path d="M70 120 L80 110" strokeOpacity="0.6" />
            <path d="M330 120 L340 110" strokeOpacity="0.6" />
            <path d="M70 180 L80 170" strokeOpacity="0.6" />
            <path d="M330 180 L340 170" strokeOpacity="0.6" />
            <path d="M120 80 L130 70" strokeOpacity="0.6" />
            <path d="M280 80 L290 70" strokeOpacity="0.6" />
            
            {/* 3D body outline */}
            <path d="M80 110 L340 110 L340 170 L80 170 Z" strokeOpacity="0.4" />
            <path d="M130 70 L290 70 L310 110 L110 110 Z" strokeOpacity="0.4" />
          </g>
          
          {/* Animated elements */}
          <g stroke="var(--automotive-blue-400)" strokeWidth="1" fill="none">
            <motion.circle
              cx="120"
              cy="190"
              r="30"
              strokeOpacity="0.3"
              animate={{
                scale: [1, 1.1, 1],
                strokeOpacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.circle
              cx="280"
              cy="190"
              r="30"
              strokeOpacity="0.3"
              animate={{
                scale: [1, 1.1, 1],
                strokeOpacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            />
          </g>
        </svg>
        
        {/* Interactive indicator */}
        <motion.div 
          className="text-center mt-4 glass-effect rounded-full px-4 py-2 mx-auto w-fit"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          data-testid="wireframe-interaction-indicator"
        >
          <div className="flex items-center space-x-2 text-white">
            <i className="fas fa-mouse-pointer animate-bounce-gentle text-sm"></i>
            <span className="text-sm font-medium">
              {isRotating ? 'Click to stop' : 'Click to rotate'}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Car3DWireframe;