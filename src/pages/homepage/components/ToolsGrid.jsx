import React from 'react';
import { motion } from 'framer-motion';
import ToolCard from './ToolCard';

const ToolsGrid = () => {
  const tools = [
    {
      id: 1,
      name: "PDF Converter",
      description: "Convert, merge, and split PDF files with professional quality output and batch processing capabilities.",
      icon: "FileText",
      path: "/pdf-converter",
      features: ["Multiple formats", "Batch processing", "High quality"],
      isPopular: true,
      isNew: false
    },
    {
      id: 2,
      name: "Color Palette Generator",
      description: "Create stunning color palettes with HEX, RGB, and CMYK values for your design projects.",
      icon: "Palette",
      path: "/color-palette-generator",
      features: ["HEX & RGB codes", "Export options", "Color harmony"],
      isPopular: false,
      isNew: true
    },
    {
      id: 3,
      name: "Image Compressor",
      description: "Optimize images without losing quality. Support for JPEG, PNG, WebP with real-time preview.",
      icon: "Image",
      path: "/image-compressor",
      features: ["Lossless compression", "Multiple formats", "Batch upload"],
      isPopular: true,
      isNew: false
    },
    {
      id: 4,
      name: "QR Code Generator",
      description: "Generate customizable QR codes for URLs, text, WiFi, and more with instant PNG download.",
      icon: "QrCode",
      path: "/qr-code-generator",
      features: ["Custom designs", "Multiple types", "High resolution"],
      isPopular: false,
      isNew: false
    },
    {
      id: 5,
      name: "Text Utilities Suite",
      description: "Complete text processing toolkit with case conversion, word counting, and formatting tools.",
      icon: "Type",
      path: "/text-utilities-suite",
      features: ["Case conversion", "Word counter", "Text formatting"],
      isPopular: false,
      isNew: true
    },
    {
      id: 6,
      name: "Password Generator",
      description: "Create secure passwords with customizable length, characters, and complexity requirements.",
      icon: "Shield",
      path: "/password-generator",
      features: ["Custom length", "Special chars", "Secure random"],
      isPopular: true,
      isNew: false
    },
    {
      id: 7,
      name: "Unit Converter",
      description: "Convert between different units of measurement including length, weight, temperature, and more.",
      icon: "Calculator",
      path: "/unit-converter",
      features: ["Multiple units", "Real-time conversion", "Precise calculations"],
      isPopular: false,
      isNew: false
    },
    {
      id: 8,
      name: "Base64 Encoder",
      description: "Encode and decode Base64 strings with support for text, images, and file uploads.",
      icon: "Code",
      path: "/base64-encoder",
      features: ["Text & files", "Instant encoding", "Copy to clipboard"],
      isPopular: false,
      isNew: false
    },
    {
      id: 9,
      name: "JSON Formatter",
      description: "Format, validate, and beautify JSON data with syntax highlighting and error detection.",
      icon: "Braces",
      path: "/json-formatter",
      features: ["Syntax highlighting", "Validation", "Minify & beautify"],
      isPopular: true,
      isNew: false
    },
    {
      id: 10,
      name: "Hash Generator",
      description: "Generate MD5, SHA-1, SHA-256 hashes for text and files with instant results and verification.",
      icon: "Hash",
      path: "/hash-generator",
      features: ["Multiple algorithms", "File support", "Instant results"],
      isPopular: false,
      isNew: true
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-surface">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Premium Tools for
            <span className="block bg-gradient-to-r from-accent via-neon-purple to-success bg-clip-text text-transparent">
              Modern Workflows
            </span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Discover our collection of carefully crafted tools designed to enhance your productivity 
            and streamline your digital workflow with stunning visual experiences.
          </p>
        </motion.div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tools?.map((tool, index) => (
            <ToolCard key={tool?.id} tool={tool} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Ready to boost your productivity?
            </h3>
            <p className="text-text-secondary mb-6">
              All tools are completely free to use with no registration required. 
              Start creating amazing results in seconds.
            </p>
            <button className="cta-primary">
              <span className="flex items-center space-x-2">
                <span>Get Started Now</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.div>
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ToolsGrid;