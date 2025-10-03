import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureHighlights = () => {
  const features = [
    {
      icon: 'Shield',
      title: 'Privacy First',
      description: 'All conversions happen locally in your browser. Your files never leave your device.',
      color: 'text-green-400'
    },
    {
      icon: 'Zap',
      title: 'Lightning Fast',
      description: 'Advanced algorithms ensure quick conversion without compromising quality.',
      color: 'text-yellow-400'
    },
    {
      icon: 'FileType',
      title: 'Multiple Formats',
      description: 'Support for PDF, Word, Excel, PowerPoint, Images, and more formats.',
      color: 'text-blue-400'
    },
    {
      icon: 'Smartphone',
      title: 'Mobile Friendly',
      description: 'Works seamlessly across all devices - desktop, tablet, and mobile.',
      color: 'text-purple-400'
    },
    {
      icon: 'Download',
      title: 'No Registration',
      description: 'Start converting immediately. No sign-up, no email required.',
      color: 'text-cyan-400'
    },
    {
      icon: 'Infinity',
      title: 'Unlimited Use',
      description: 'Convert as many files as you need, completely free of charge.',
      color: 'text-orange-400'
    }
  ];

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-3">
          Why Choose Our PDF Converter?
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Experience the perfect blend of functionality and design with our advanced file conversion tool
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features?.map((feature, index) => (
          <div
            key={index}
            className="glass-card p-6 hover:neon-glow transition-all duration-300 hover:scale-105 group"
          >
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-surface/50 ${feature?.color} group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={feature?.icon} size={24} />
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                  {feature?.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {feature?.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Stats Section */}
      <div className="mt-12 glass-card p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">10M+</div>
            <div className="text-sm text-text-secondary">Files Converted</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">15+</div>
            <div className="text-sm text-text-secondary">File Formats</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">99.9%</div>
            <div className="text-sm text-text-secondary">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">2.3s</div>
            <div className="text-sm text-text-secondary">Avg. Speed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureHighlights;