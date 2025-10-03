import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const ToolCard = ({ tool, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: "easeOut" 
      }}
      className="group relative"
    >
      <Link to={tool?.path}>
        <div
          className="relative glass-card p-6 h-full transition-all duration-500 cursor-pointer tilt-hover"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Background Glow Effect */}
          <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
            isHovered ? 'bg-gradient-to-br from-accent/10 via-transparent to-neon-purple/10' : ''
          }`} />
          
          {/* Neon Border Effect */}
          <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
            isHovered ? 'shadow-[0_0_30px_rgba(0,212,255,0.3)]' : ''
          }`} />

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full">
            {/* Icon Container */}
            <div className="flex items-center justify-center mb-6">
              <motion.div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                  isHovered 
                    ? 'bg-gradient-to-br from-accent to-neon-purple shadow-lg' 
                    : 'bg-surface border border-glass-border'
                }`}
                animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Icon 
                  name={tool?.icon} 
                  size={28} 
                  className={`transition-colors duration-300 ${
                    isHovered ? 'text-primary' : 'text-accent'
                  }`} 
                />
              </motion.div>
            </div>

            {/* Tool Info */}
            <div className="flex-1 text-center space-y-3">
              <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                {tool?.name}
              </h3>
              
              <p className="text-text-secondary text-sm leading-relaxed">
                {tool?.description}
              </p>

              {/* Features List */}
              <div className="space-y-2 pt-2">
                {tool?.features?.map((feature, idx) => (
                  <div key={idx} className="flex items-center justify-center space-x-2 text-xs text-text-secondary">
                    <div className="w-1 h-1 bg-accent rounded-full" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-6">
              <motion.div
                className={`w-full py-3 px-4 rounded-lg text-sm font-medium text-center transition-all duration-300 ${
                  isHovered
                    ? 'bg-accent text-accent-foreground shadow-lg'
                    : 'bg-surface border border-glass-border text-text-secondary'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center justify-center space-x-2">
                  <span>Try Now</span>
                  <Icon name="ArrowRight" size={14} />
                </span>
              </motion.div>
            </div>

            {/* Popular Badge */}
            {tool?.isPopular && (
              <div className="absolute -top-2 -right-2 z-20">
                <div className="bg-gradient-to-r from-success to-accent px-3 py-1 rounded-full text-xs font-semibold text-primary">
                  Popular
                </div>
              </div>
            )}

            {/* New Badge */}
            {tool?.isNew && (
              <div className="absolute -top-2 -left-2 z-20">
                <div className="bg-gradient-to-r from-neon-purple to-accent px-3 py-1 rounded-full text-xs font-semibold text-primary">
                  New
                </div>
              </div>
            )}
          </div>

          {/* Hover Particles Effect */}
          {isHovered && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(6)]?.map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-accent rounded-full"
                  initial={{ 
                    x: Math.random() * 100 + '%', 
                    y: Math.random() * 100 + '%',
                    opacity: 0 
                  }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{ 
                    duration: 2,
                    delay: i * 0.2,
                    repeat: Infinity 
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default ToolCard;