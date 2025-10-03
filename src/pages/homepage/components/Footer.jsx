import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const toolLinks = [
    { name: "PDF Converter", path: "/pdf-converter" },
    { name: "Color Palette Generator", path: "/color-palette-generator" },
    { name: "Image Compressor", path: "/image-compressor" },
    { name: "QR Code Generator", path: "/qr-code-generator" },
    { name: "Text Utilities Suite", path: "/text-utilities-suite" }
  ];

  const socialLinks = [
    { name: "Zedge", icon: "Globe", url: "https://zedge.com" },
    { name: "Instagram", icon: "Instagram", url: "https://instagram.com" },
    { name: "Threads", icon: "MessageCircle", url: "https://threads.net" },
    { name: "Telegram", icon: "Send", url: "https://telegram.org" }
  ];

  return (
    <footer className="bg-gradient-to-t from-background via-surface to-background border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/homepage" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-neon-purple rounded-xl flex items-center justify-center glass-card group-hover:neon-glow transition-all duration-300">
                  <Icon name="Zap" size={24} className="text-primary" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-accent to-neon-purple rounded-xl opacity-20 group-hover:opacity-40 blur transition-opacity duration-300"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                  Free Tools Hub
                </span>
                <span className="text-sm text-text-secondary font-mono">
                  Where utility meets artistry
                </span>
              </div>
            </Link>
            
            <p className="text-text-secondary leading-relaxed max-w-md">
              Transform your productivity with our collection of premium tools designed for modern workflows. 
              Experience the perfect blend of functionality and stunning visual design.
            </p>

            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              {socialLinks?.map((social, index) => (
                <motion.a
                  key={index}
                  href={social?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center text-text-secondary hover:text-accent hover:neon-glow transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon name={social?.icon} size={18} />
                </motion.a>
              ))}
              
              {/* Monetag Ad Link */}
              <motion.a
                href="https://otieu.com/4/9940713"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-neon-purple/20 to-accent/20 border border-neon-purple/40 text-neon-purple hover:text-accent hover:border-accent/60 transition-all duration-300 neon-glow-hover text-sm font-medium flex items-center space-x-2"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon name="ExternalLink" size={16} />
                <span>Sponsor</span>
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/homepage" 
                  className="text-text-secondary hover:text-accent transition-colors duration-300 flex items-center space-x-2"
                >
                  <Icon name="Home" size={16} />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <a 
                  href="#tools" 
                  className="text-text-secondary hover:text-accent transition-colors duration-300 flex items-center space-x-2"
                >
                  <Icon name="Grid" size={16} />
                  <span>All Tools</span>
                </a>
              </li>
              <li>
                <a 
                  href="#features" 
                  className="text-text-secondary hover:text-accent transition-colors duration-300 flex items-center space-x-2"
                >
                  <Icon name="Star" size={16} />
                  <span>Features</span>
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  className="text-text-secondary hover:text-accent transition-colors duration-300 flex items-center space-x-2"
                >
                  <Icon name="Info" size={16} />
                  <span>About</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Tools */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-foreground">Popular Tools</h3>
            <ul className="space-y-3">
              {toolLinks?.map((tool, index) => (
                <li key={index}>
                  <Link 
                    to={tool?.path} 
                    className="text-text-secondary hover:text-accent transition-colors duration-300 text-sm"
                  >
                    {tool?.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-glass-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-text-secondary text-sm">
              © {currentYear} Free Tools Hub. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-sm">
              <a href="#privacy" className="text-text-secondary hover:text-accent transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#terms" className="text-text-secondary hover:text-accent transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#contact" className="text-text-secondary hover:text-accent transition-colors duration-300">
                Contact
              </a>
            </div>
          </div>

          {/* Made with Love */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 text-text-secondary text-sm">
              <span>Made with</span>
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  color: ["#ff4444", "#ff6b6b", "#ff4444"]
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Icon name="Heart" size={16} className="text-error" />
              </motion.div>
              <span>for productivity enthusiasts</span>
            </div>
          </div>
        </div>
      </div>
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
    </footer>
  );
};

export default Footer;