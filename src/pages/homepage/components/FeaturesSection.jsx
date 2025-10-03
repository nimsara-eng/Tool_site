import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const FeaturesSection = () => {
  const features = [
    {
      icon: "Zap",
      title: "Lightning Fast",
      description: "All tools are optimized for speed with instant results and real-time processing capabilities.",
      color: "accent"
    },
    {
      icon: "Shield",
      title: "Privacy First",
      description: "Your data never leaves your browser. All processing happens locally for maximum security.",
      color: "success"
    },
    {
      icon: "Smartphone",
      title: "Mobile Optimized",
      description: "Responsive design that works perfectly on all devices with touch-friendly interfaces.",
      color: "neon-purple"
    },
    {
      icon: "Download",
      title: "No Registration",
      description: "Start using any tool immediately without creating accounts or providing personal information.",
      color: "warning"
    },
    {
      icon: "Palette",
      title: "Beautiful Design",
      description: "Stunning glassmorphism UI with 3D effects that make productivity tools a visual delight.",
      color: "accent"
    },
    {
      icon: "Code",
      title: "Developer Friendly",
      description: "Built with modern web technologies and optimized for performance across all browsers.",
      color: "success"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-neon-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-success/5 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose
            <span className="block bg-gradient-to-r from-accent to-neon-purple bg-clip-text text-transparent">
              Free Tools Hub?
            </span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Experience the perfect combination of powerful functionality and stunning design 
            that sets our tools apart from the competition.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features?.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="glass-card p-8 h-full transition-all duration-500 hover:neon-glow tilt-hover">
                {/* Icon */}
                <div className="flex items-center justify-center mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-${feature?.color}/20 to-${feature?.color}/10 border border-${feature?.color}/30 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon 
                      name={feature?.icon} 
                      size={28} 
                      className={`text-${feature?.color} group-hover:text-${feature?.color} transition-colors duration-300`} 
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                    {feature?.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {feature?.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 via-transparent to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20"
        >
          <div className="glass-card p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-accent">10+</div>
                <div className="text-sm text-text-secondary">Premium Tools</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-success">100%</div>
                <div className="text-sm text-text-secondary">Free Forever</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-neon-purple">0</div>
                <div className="text-sm text-text-secondary">Registration Required</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-warning">24/7</div>
                <div className="text-sm text-text-secondary">Always Available</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;