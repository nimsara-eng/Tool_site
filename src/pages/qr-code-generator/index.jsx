import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import QRInput from './components/QRInput';
import QRCustomization from './components/QRCustomization';
import QRPreview from './components/QRPreview';
import BatchGenerator from './components/BatchGenerator';

const QRCodeGenerator = () => {
  const [qrData, setQrData] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeView, setActiveView] = useState('single');
  const [customization, setCustomization] = useState({
    size: 300,
    foregroundColor: '#000000',
    backgroundColor: '#ffffff',
    errorCorrection: 'M',
    margin: 4
  });

  const handleDataChange = (data) => {
    setQrData(data);
  };

  const handleGenerate = async () => {
    if (!qrData) return;
    
    setIsGenerating(true);
    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsGenerating(false);
  };

  const handleDownload = (format) => {
    // Simulate download
    const link = document.createElement('a');
    const filename = `qr-code-${Date.now()}.${format}`;
    
    switch (format) {
      case 'png':
        link.href = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
        break;
      case 'svg':
        link.href = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==';
        break;
      case 'pdf':
        link.href = 'data:application/pdf;base64,JVBERi0xLjQKJdPr6eEKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFszIDAgUl0KL0NvdW50IDEKPD4KZW5kb2JqCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAyIDAgUgovTWVkaWFCb3ggWzAgMCA2MTIgNzkyXQo+PgplbmRvYmoKeHJlZgowIDQKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDA5IDAwMDAwIG4gCjAwMDAwMDAwNTggMDAwMDAgbiAKMDAwMDAwMDExNSAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9TaXplIDQKL1Jvb3QgMSAwIFIKPj4Kc3RhcnR4cmVmCjE3NAolJUVPRgo=';
        break;
      default:
        return;
    }
    
    link.download = filename;
    link?.click();
  };

  const handleBatchGenerate = (codes) => {
    console.log('Batch generated:', codes);
  };

  const viewTabs = [
    { id: 'single', label: 'Single QR Code', icon: 'Square' },
    { id: 'batch', label: 'Batch Generator', icon: 'Layers' }
  ];

  return (
    <>
      <Helmet>
        <title>QR Code Generator - Free Tools Hub</title>
        <meta name="description" content="Generate custom QR codes instantly with our advanced QR code generator. Support for URLs, text, WiFi, vCards, and more. Download in PNG, SVG, or PDF formats." />
        <meta name="keywords" content="QR code generator, QR codes, barcode generator, URL to QR, WiFi QR code, vCard QR, batch QR generator" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-neon-purple rounded-2xl flex items-center justify-center glass-card neon-glow">
                  <Icon name="QrCode" size={32} className="text-primary" />
                </div>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                  QR Code
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-neon-purple"> Generator</span>
                </h1>
                <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                  Create custom QR codes instantly with advanced customization options. 
                  Support for URLs, text, WiFi credentials, vCards, and batch generation.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-text-secondary">
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} className="text-accent" />
                  <span>Instant Generation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Palette" size={16} className="text-accent" />
                  <span>Full Customization</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Download" size={16} className="text-accent" />
                  <span>Multiple Formats</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-accent" />
                  <span>Privacy First</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* View Tabs */}
        <section className="px-4 sm:px-6 lg:px-8 mb-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-center">
              <div className="flex space-x-1 glass-card p-1 rounded-xl">
                {viewTabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveView(tab?.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                      activeView === tab?.id
                        ? 'bg-accent text-primary neon-glow' :'text-text-secondary hover:text-accent hover:bg-surface/50'
                    }`}
                  >
                    <Icon name={tab?.icon} size={18} />
                    <span className="font-medium">{tab?.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-7xl mx-auto">
            {activeView === 'single' ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Input Section */}
                <div className="lg:col-span-1 space-y-6">
                  <QRInput
                    onDataChange={handleDataChange}
                    onGenerate={handleGenerate}
                    isGenerating={isGenerating}
                  />
                </div>

                {/* Customization Section */}
                <div className="lg:col-span-1 space-y-6">
                  <QRCustomization
                    customization={customization}
                    onCustomizationChange={setCustomization}
                  />
                </div>

                {/* Preview Section */}
                <div className="lg:col-span-1 space-y-6">
                  <QRPreview
                    qrCodeData={qrData}
                    customization={customization}
                    onDownload={handleDownload}
                    isGenerating={isGenerating}
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Batch Generator */}
                <div className="space-y-6">
                  <BatchGenerator
                    customization={customization}
                    onBatchGenerate={handleBatchGenerate}
                  />
                </div>

                {/* Customization for Batch */}
                <div className="space-y-6">
                  <QRCustomization
                    customization={customization}
                    onCustomizationChange={setCustomization}
                  />
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-surface/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Powerful QR Code Features
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Everything you need to create professional QR codes for any purpose
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: 'Type',
                  title: 'Multiple Data Types',
                  description: 'Support for text, URLs, emails, phone numbers, WiFi credentials, and vCards'
                },
                {
                  icon: 'Palette',
                  title: 'Full Customization',
                  description: 'Custom colors, sizes, error correction levels, and margin settings'
                },
                {
                  icon: 'Download',
                  title: 'Multiple Formats',
                  description: 'Download as PNG, SVG, or PDF for any use case or printing requirement'
                },
                {
                  icon: 'Layers',
                  title: 'Batch Generation',
                  description: 'Generate multiple QR codes at once with bulk data input and ZIP download'
                },
                {
                  icon: 'Shield',
                  title: 'Privacy First',
                  description: 'All processing happens locally in your browser - no data sent to servers'
                },
                {
                  icon: 'Zap',
                  title: 'Instant Results',
                  description: 'Real-time preview and instant generation with optimized performance'
                }
              ]?.map((feature, index) => (
                <div
                  key={index}
                  className="glass-card p-6 hover:neon-glow transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <Icon name={feature?.icon} size={24} className="text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature?.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {feature?.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-4 sm:px-6 lg:px-8 py-8 border-t border-glass-border">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-neon-purple rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={16} className="text-primary" />
                </div>
                <span className="text-foreground font-semibold">Free Tools Hub</span>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-text-secondary">
                <span>© {new Date()?.getFullYear()} Free Tools Hub</span>
                <div className="flex items-center space-x-4">
                  <a href="#" className="hover:text-accent transition-colors">Privacy</a>
                  <a href="#" className="hover:text-accent transition-colors">Terms</a>
                  <a href="#" className="hover:text-accent transition-colors">Support</a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default QRCodeGenerator;