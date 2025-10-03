import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ToolsGrid from './components/ToolsGrid';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';

const Homepage = () => {
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleSmoothScroll = (e) => {
      const target = e?.target?.getAttribute('href');
      if (target && target?.startsWith('#')) {
        e?.preventDefault();
        const element = document.querySelector(target);
        if (element) {
          element?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    // Add event listeners for smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]');
    links?.forEach(link => {
      link?.addEventListener('click', handleSmoothScroll);
    });

    // Cleanup event listeners
    return () => {
      links?.forEach(link => {
        link?.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Free Tools Hub - Where Utility Meets Artistry</title>
        <meta 
          name="description" 
          content="Transform your productivity with our collection of premium tools designed for modern workflows. Experience the perfect blend of functionality and stunning visual design." 
        />
        <meta name="keywords" content="free tools, productivity, PDF converter, color palette, image compressor, QR code generator, text utilities" />
        <meta name="author" content="Free Tools Hub" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="Free Tools Hub - Where Utility Meets Artistry" />
        <meta property="og:description" content="Transform your productivity with our collection of premium tools designed for modern workflows." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://freetoolshub.com" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free Tools Hub - Where Utility Meets Artistry" />
        <meta name="twitter:description" content="Transform your productivity with our collection of premium tools designed for modern workflows." />
        
        {/* Favicon and Theme */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <meta name="theme-color" content="#00d4ff" />
        
        {/* Viewport and Mobile Optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* Header Navigation */}
        <Header />

        {/* Main Content */}
        <main className="relative">
          {/* Hero Section */}
          <section id="hero">
            <HeroSection />
          </section>

          {/* Tools Grid Section */}
          <section id="tools">
            <ToolsGrid />
          </section>

          {/* Features Section */}
          <section id="features">
            <FeaturesSection />
          </section>
        </main>

        {/* Footer */}
        <Footer />

        {/* Background Decorative Elements */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Gradient Mesh Background */}
          <div className="absolute inset-0 gradient-mesh opacity-20"></div>
          
          {/* Floating Orbs */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-purple/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-3/4 left-1/2 w-72 h-72 bg-success/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        {/* Scroll to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 glass-card rounded-full flex items-center justify-center text-accent hover:neon-glow transition-all duration-300 z-50 opacity-0 hover:opacity-100 focus:opacity-100"
          style={{
            opacity: typeof window !== 'undefined' && window.scrollY > 500 ? 1 : 0
          }}
          aria-label="Scroll to top"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      </div>
    </>
  );
};

export default Homepage;