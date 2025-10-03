import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import FileDropZone from './components/FileDropZone';
import FormatSelector from './components/FormatSelector';
import ConversionProgress from './components/ConversionProgress';
import ConversionResult from './components/ConversionResult';
import FeatureHighlights from './components/FeatureHighlights';

const PDFConverter = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedFormat, setSelectedFormat] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [convertedFile, setConvertedFile] = useState(null);
  const [currentStep, setCurrentStep] = useState('upload'); // upload, format, processing, result

  const acceptedFormats = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'tiff', 'txt', 'rtf'];

  const getFileFormat = (fileName) => {
    return fileName?.split('.')?.pop()?.toLowerCase();
  };

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setCurrentStep('format');
    setSelectedFormat('');
    setConvertedFile(null);
    setProgress(0);
  };

  const handleFormatChange = (format) => {
    setSelectedFormat(format);
  };

  const startConversion = () => {
    if (!selectedFile || !selectedFormat) return;
    
    setIsProcessing(true);
    setCurrentStep('processing');
    setProgress(0);

    // Simulate conversion process
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);
  };

  const handleConversionComplete = () => {
    setIsProcessing(false);
    setCurrentStep('result');
    
    // Create mock converted file
    const mockConvertedFile = {
      name: `${selectedFile?.name?.split('.')?.[0]}_converted.${selectedFormat}`,
      size: selectedFile?.size * (0.8 + Math.random() * 0.4), // Simulate size variation
      type: `application/${selectedFormat}`,
      url: URL.createObjectURL(selectedFile) // Mock URL
    };
    
    setConvertedFile(mockConvertedFile);
  };

  const handleDownload = () => {
    if (convertedFile) {
      const link = document.createElement('a');
      link.href = convertedFile?.url;
      link.download = convertedFile?.name;
      document.body?.appendChild(link);
      link?.click();
      document.body?.removeChild(link);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setSelectedFormat('');
    setIsProcessing(false);
    setProgress(0);
    setConvertedFile(null);
    setCurrentStep('upload');
  };

  useEffect(() => {
    return () => {
      if (convertedFile?.url) {
        URL.revokeObjectURL(convertedFile?.url);
      }
    };
  }, [convertedFile]);

  return (
    <>
      <Helmet>
        <title>PDF Converter - Free Tools Hub</title>
        <meta name="description" content="Convert PDF files to Word, Excel, PowerPoint, Images and more. Fast, secure, and completely free online file converter." />
        <meta name="keywords" content="PDF converter, file conversion, PDF to Word, PDF to Excel, online converter" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="Sparkles" size={16} />
                <span>Advanced File Conversion</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                PDF <span className="text-accent">Converter</span>
              </h1>
              
              <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
                Transform your documents with our powerful, privacy-first converter. 
                Support for 15+ formats with lightning-fast processing.
              </p>
            </div>

            {/* Conversion Interface */}
            <div className="max-w-4xl mx-auto">
              <div className="glass-card p-8 mb-8">
                {currentStep === 'upload' && (
                  <div className="space-y-6">
                    <FileDropZone
                      onFileSelect={handleFileSelect}
                      acceptedFormats={acceptedFormats}
                      isProcessing={isProcessing}
                    />
                  </div>
                )}

                {currentStep === 'format' && selectedFile && (
                  <div className="space-y-8">
                    {/* Selected File Info */}
                    <div className="flex items-center justify-between p-4 bg-surface/30 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                          <Icon name="File" size={20} className="text-accent" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{selectedFile?.name}</h4>
                          <p className="text-sm text-text-secondary">
                            {(selectedFile?.size / 1024 / 1024)?.toFixed(2)} MB • {getFileFormat(selectedFile?.name)?.toUpperCase()}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleReset}
                        className="p-2 hover:bg-surface rounded-lg transition-colors duration-200"
                      >
                        <Icon name="X" size={16} className="text-text-secondary hover:text-foreground" />
                      </button>
                    </div>

                    <FormatSelector
                      selectedFormat={selectedFormat}
                      onFormatChange={handleFormatChange}
                      sourceFormat={getFileFormat(selectedFile?.name)}
                    />

                    {selectedFormat && (
                      <div className="flex justify-center">
                        <button
                          onClick={startConversion}
                          className="cta-primary px-8 py-3 rounded-xl font-semibold flex items-center space-x-2 hover:scale-105 transition-all duration-300"
                        >
                          <Icon name="Play" size={20} />
                          <span>Start Conversion</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {currentStep === 'processing' && (
                  <ConversionProgress
                    isProcessing={isProcessing}
                    progress={progress}
                    fileName={selectedFile?.name}
                    onComplete={handleConversionComplete}
                  />
                )}

                {currentStep === 'result' && convertedFile && (
                  <ConversionResult
                    convertedFile={convertedFile}
                    originalFileName={selectedFile?.name}
                    targetFormat={selectedFormat}
                    onDownload={handleDownload}
                    onReset={handleReset}
                    fileSize={convertedFile?.size}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <FeatureHighlights />
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-surface/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                How It Works
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Convert your files in three simple steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Upload File',
                  description: 'Drag and drop your file or click to browse from your device',
                  icon: 'Upload'
                },
                {
                  step: '02',
                  title: 'Choose Format',
                  description: 'Select your desired output format from our supported options',
                  icon: 'Settings'
                },
                {
                  step: '03',
                  title: 'Download',
                  description: 'Get your converted file instantly and securely',
                  icon: 'Download'
                }
              ]?.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto neon-glow">
                      <Icon name={item?.icon} size={24} className="text-accent" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-primary rounded-full flex items-center justify-center text-sm font-bold">
                      {item?.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {item?.title}
                  </h3>
                  <p className="text-text-secondary">
                    {item?.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-glass-border">
          <div className="max-w-7xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-neon-purple rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={16} className="text-primary" />
              </div>
              <span className="text-xl font-bold text-foreground">Free Tools Hub</span>
            </div>
            
            <p className="text-text-secondary mb-6">
              Where utility meets artistry. Convert files with style.
            </p>
            
            <div className="flex justify-center space-x-6">
              {[
                { name: 'Zedge', icon: 'Smartphone' },
                { name: 'Instagram', icon: 'Instagram' },
                { name: 'Threads', icon: 'MessageCircle' },
                { name: 'Telegram', icon: 'Send' }
              ]?.map((social) => (
                <a
                  key={social?.name}
                  href="#"
                  className="w-10 h-10 bg-surface/50 rounded-lg flex items-center justify-center hover:bg-accent/20 hover:text-accent transition-all duration-300"
                >
                  <Icon name={social?.icon} size={18} />
                </a>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-glass-border">
              <p className="text-sm text-text-secondary">
                © {new Date()?.getFullYear()} Free Tools Hub. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default PDFConverter;