import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Home', path: '/homepage', icon: 'Home' },
    { name: 'PDF Tools', path: '/pdf-converter', icon: 'FileText' },
    { name: 'Colors', path: '/color-palette-generator', icon: 'Palette' },
    { name: 'Images', path: '/image-compressor', icon: 'Image' },
    { name: 'QR Codes', path: '/qr-code-generator', icon: 'QrCode' }
  ];

  const moreItems = [
    { name: 'Text Tools', path: '/text-utilities-suite', icon: 'Type' }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const Logo = () => (
    <Link to="/homepage" className="flex items-center space-x-3 group">
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-accent to-neon-purple rounded-xl flex items-center justify-center glass-card group-hover:neon-glow transition-all duration-300">
          <Icon name="Zap" size={20} className="text-primary" />
        </div>
        <div className="absolute -inset-1 bg-gradient-to-r from-accent to-neon-purple rounded-xl opacity-20 group-hover:opacity-40 blur transition-opacity duration-300"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
          Free Tools Hub
        </span>
        <span className="text-xs text-text-secondary font-mono">
          Where utility meets artistry
        </span>
      </div>
    </Link>
  );

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass backdrop-blur-glass shadow-glass' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`nav-link flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  isActivePath(item?.path)
                    ? 'bg-accent/10 text-accent neon-glow' :'text-text-secondary hover:text-accent hover:bg-surface/50'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span className="font-medium">{item?.name}</span>
              </Link>
            ))}

            {/* More Dropdown */}
            <div className="relative group">
              <button className="nav-link flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 text-text-secondary hover:text-accent hover:bg-surface/50">
                <Icon name="MoreHorizontal" size={16} />
                <span className="font-medium">More</span>
              </button>
              
              <div className="absolute top-full right-0 mt-2 w-48 glass-card opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                {moreItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className={`flex items-center space-x-3 px-4 py-3 text-sm transition-colors duration-200 ${
                      isActivePath(item?.path)
                        ? 'text-accent bg-accent/10' :'text-text-secondary hover:text-accent hover:bg-surface/50'
                    }`}
                  >
                    <Icon name={item?.icon} size={16} />
                    <span>{item?.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Monetag Ad Button */}
            <a
              href="https://otieu.com/4/9940713"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-neon-purple/10 to-accent/10 border border-neon-purple/30 text-neon-purple hover:text-accent hover:border-accent/50 transition-all duration-300 neon-glow-hover text-sm font-medium"
            >
              <Icon name="Zap" size={16} />
              <span>Sponsored</span>
            </a>
            
            <Button
              variant="default"
              className="cta-primary"
              iconName="Sparkles"
              iconPosition="left"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-text-secondary hover:text-accent hover:bg-surface/50 transition-colors duration-200"
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="py-4 space-y-2">
            {[...navigationItems, ...moreItems]?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActivePath(item?.path)
                    ? 'bg-accent/10 text-accent neon-glow' :'text-text-secondary hover:text-accent hover:bg-surface/50'
                }`}
              >
                <Icon name={item?.icon} size={18} />
                <span className="font-medium">{item?.name}</span>
              </Link>
            ))}
            
            <div className="pt-4 border-t border-glass-border">
              {/* Monetag Ad Button for Mobile */}
              <div className="mb-4">
                <a
                  href="https://otieu.com/4/9940713"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center space-x-2 px-4 py-3 rounded-lg bg-gradient-to-r from-neon-purple/10 to-accent/10 border border-neon-purple/30 text-neon-purple hover:text-accent hover:border-accent/50 transition-all duration-300 neon-glow-hover font-medium"
                >
                  <Icon name="Zap" size={18} />
                  <span>Sponsored Link</span>
                </a>
              </div>
              
              <Button
                variant="default"
                className="w-full cta-primary"
                iconName="Sparkles"
                iconPosition="left"
              >
                Get Started
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;