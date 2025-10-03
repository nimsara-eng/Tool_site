import React, { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import TextEditor from './components/TextEditor';
import TextStats from './components/TextStats';
import CaseConverter from './components/CaseConverter';
import TextUtilities from './components/TextUtilities';
import FloatingParticles from './components/FloatingParticles';

const TextUtilitiesSuite = () => {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    sentences: 0,
    paragraphs: 0
  });

  const handleStatsUpdate = useCallback((newStats) => {
    setStats(newStats);
  }, []);

  // Sample text for demonstration
  const sampleTexts = [
    "The quick brown fox jumps over the lazy dog. This pangram contains every letter of the alphabet at least once.",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "In a hole in the ground there lived a hobbit. Not a nasty, dirty, wet hole, filled with the ends of worms and an oozy smell.",
    "To be or not to be, that is the question. Whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune."
  ];

  const loadSampleText = () => {
    const randomText = sampleTexts?.[Math.floor(Math.random() * sampleTexts?.length)];
    setText(randomText);
  };

  return (
    <>
      <Helmet>
        <title>Text Utilities Suite - Free Tools Hub</title>
        <meta name="description" content="Comprehensive text processing tools including case converter, word counter, and text utilities. Transform your text with beautiful, efficient tools." />
        <meta name="keywords" content="text converter, case converter, word counter, text utilities, text tools, string manipulation" />
      </Helmet>
      <div className="min-h-screen bg-background relative overflow-hidden">
        <FloatingParticles />
        
        <Header />

        {/* Hero Section */}
        <section className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
                <Icon name="Sparkles" size={16} />
                <span>Text Processing Made Beautiful</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                Text Utilities
                <span className="block text-accent">Suite</span>
              </h1>
              
              <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                Transform your text with our comprehensive suite of utilities. From case conversion to word counting, 
                experience text processing where functionality meets artistry.
              </p>

              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <button
                  onClick={loadSampleText}
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-surface/50 border border-glass-border text-text-secondary hover:text-accent hover:border-accent/50 transition-all duration-300 neon-glow-hover"
                >
                  <Icon name="FileText" size={16} />
                  <span>Load Sample Text</span>
                </button>
                <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                  <Icon name="Zap" size={16} />
                  <span>Real-time Processing</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="relative z-10 px-4 sm:px-6 lg:px-8 pb-20">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Text Editor */}
            <TextEditor 
              text={text} 
              setText={setText} 
              onStatsUpdate={handleStatsUpdate} 
            />

            {/* Text Statistics */}
            <TextStats stats={stats} />

            {/* Case Converter */}
            <CaseConverter text={text} setText={setText} />

            {/* Text Utilities */}
            <TextUtilities text={text} setText={setText} />

            {/* Features Grid */}
            <section className="pt-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Powerful Text Processing
                </h2>
                <p className="text-text-secondary max-w-2xl mx-auto">
                  Everything you need to manipulate, analyze, and transform text with precision and style.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    icon: 'Type',
                    title: 'Case Conversion',
                    description: 'Transform text between uppercase, lowercase, title case, camelCase, and more with instant preview.',
                    features: ['8 Case Types', 'Instant Preview', 'Copy to Clipboard']
                  },
                  {
                    icon: 'BarChart3',
                    title: 'Text Analytics',
                    description: 'Comprehensive text statistics including word count, character count, reading time, and more.',
                    features: ['Real-time Stats', 'Reading Time', 'Speaking Time']
                  },
                  {
                    icon: 'Wrench',
                    title: 'Text Utilities',
                    description: 'Advanced text manipulation tools for cleaning, formatting, and extracting information.',
                    features: ['Remove Duplicates', 'Extract Emails', 'Word Frequency']
                  },
                  {
                    icon: 'Download',
                    title: 'Export Options',
                    description: 'Download processed text as files or share directly with built-in sharing capabilities.',
                    features: ['TXT Download', 'Native Sharing', 'Clipboard Copy']
                  },
                  {
                    icon: 'Smartphone',
                    title: 'Mobile Optimized',
                    description: 'Fully responsive design with touch-optimized interactions for seamless mobile experience.',
                    features: ['Touch Friendly', 'Responsive UI', 'Fast Performance']
                  },
                  {
                    icon: 'Shield',
                    title: 'Privacy First',
                    description: 'All text processing happens locally in your browser. Your data never leaves your device.',
                    features: ['Local Processing', 'No Data Storage', 'Complete Privacy']
                  }
                ]?.map((feature, index) => (
                  <div
                    key={index}
                    className="glass-card p-6 space-y-4 hover:scale-105 transition-all duration-300 neon-glow-hover"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-3 rounded-xl bg-accent/10 text-accent">
                        <Icon name={feature?.icon} size={24} />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {feature?.title}
                      </h3>
                    </div>
                    
                    <p className="text-text-secondary leading-relaxed">
                      {feature?.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {feature?.features?.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-surface/50 text-xs text-text-secondary border border-glass-border"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Usage Tips */}
            <section className="glass-card p-8 space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Pro Tips for Text Processing
                </h2>
                <p className="text-text-secondary">
                  Get the most out of your text utilities with these expert tips.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    icon: 'Lightbulb',
                    title: 'Keyboard Shortcuts',
                    tip: 'Use Ctrl+A to select all text, Ctrl+C to copy, and Ctrl+V to paste for faster workflow.'
                  },
                  {
                    icon: 'Target',
                    title: 'Batch Processing',
                    tip: 'Process multiple paragraphs at once by pasting large blocks of text into the editor.'
                  },
                  {
                    icon: 'Repeat',
                    title: 'Chain Operations',
                    tip: 'Apply multiple text utilities in sequence for complex text transformations.'
                  },
                  {
                    icon: 'Save',
                    title: 'Save Your Work',
                    tip: 'Download processed text as TXT files or copy to clipboard for use in other applications.'
                  }
                ]?.map((tip, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-xl bg-surface/30 border border-glass-border">
                    <div className="p-2 rounded-lg bg-accent/10 text-accent flex-shrink-0">
                      <Icon name={tip?.icon} size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{tip?.title}</h4>
                      <p className="text-sm text-text-secondary">{tip?.tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-glass-border bg-surface/30 backdrop-blur-glass">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-neon-purple rounded-lg flex items-center justify-center">
                  <Icon name="Type" size={16} className="text-primary" />
                </div>
                <span className="text-xl font-bold text-foreground">Free Tools Hub</span>
              </div>
              
              <p className="text-text-secondary max-w-md mx-auto">
                Where utility meets artistry. Transform your productivity with beautiful, efficient tools.
              </p>
              
              <div className="flex justify-center space-x-6">
                {[
                  { name: 'Zedge', icon: 'Smartphone', href: '#' },
                  { name: 'Instagram', icon: 'Instagram', href: '#' },
                  { name: 'Threads', icon: 'MessageCircle', href: '#' },
                  { name: 'Telegram', icon: 'Send', href: '#' }
                ]?.map((social) => (
                  <a
                    key={social?.name}
                    href={social?.href}
                    className="p-3 rounded-xl bg-surface/50 border border-glass-border text-text-secondary hover:text-accent hover:border-accent/50 transition-all duration-300 neon-glow-hover"
                    title={social?.name}
                  >
                    <Icon name={social?.icon} size={20} />
                  </a>
                ))}
              </div>
              
              <div className="pt-6 border-t border-glass-border">
                <p className="text-sm text-text-secondary">
                  © {new Date()?.getFullYear()} Free Tools Hub. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default TextUtilitiesSuite;