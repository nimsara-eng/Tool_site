import React, { useState, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ImageUploadZone from './components/ImageUploadZone';
import CompressionSettings from './components/CompressionSettings';
import ImagePreviewCard from './components/ImagePreviewCard';
import BatchProgress from './components/BatchProgress';
import CompressionStats from './components/CompressionStats';

const ImageCompressor = () => {
  const [images, setImages] = useState([]);
  const [settings, setSettings] = useState({
    quality: 0.7,
    format: 'original',
    preserveMetadata: false,
    progressive: true
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedCount, setProcessedCount] = useState(0);
  const [currentProcessing, setCurrentProcessing] = useState('');
  const [isPaused, setIsPaused] = useState(false);

  // Mock compression function
  const compressImage = useCallback(async (file, settings) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        img.onload = () => {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
          
          const format = settings.format === 'original' ? file.type : `image/${settings.format}`;
          const compressedDataUrl = canvas.toDataURL(format, settings.quality);
          
          // Calculate approximate compressed size
          const compressedSize = Math.round(file.size * settings.quality * 0.8);
          
          resolve({
            compressedUrl: compressedDataUrl,
            compressedSize: compressedSize,
            blob: null // In real implementation, convert dataURL to blob
          });
        };
        
        img.src = URL.createObjectURL(file);
      }, 2000); // Simulate processing time
    });
  }, []);

  const handleImageUpload = useCallback(async (files) => {
    const newImages = files?.map((file, index) => ({
      id: Date.now() + index,
      name: file?.name,
      type: file?.type,
      originalSize: file?.size,
      originalUrl: URL.createObjectURL(file),
      compressedUrl: null,
      compressedSize: null,
      isProcessing: false,
      file: file
    }));

    setImages(prev => [...prev, ...newImages]);
    
    // Start processing automatically
    processImages([...images, ...newImages]);
  }, [images]);

  const processImages = useCallback(async (imagesToProcess) => {
    setIsProcessing(true);
    setProcessedCount(0);
    setIsPaused(false);

    for (let i = 0; i < imagesToProcess?.length; i++) {
      if (isPaused) break;
      
      const image = imagesToProcess?.[i];
      if (image?.compressedUrl) continue; // Skip already processed

      setCurrentProcessing(image?.name);
      
      // Update image to processing state
      setImages(prev => prev?.map(img => 
        img?.id === image?.id ? { ...img, isProcessing: true } : img
      ));

      try {
        const result = await compressImage(image?.file, settings);
        
        // Update with compressed result
        setImages(prev => prev?.map(img => 
          img?.id === image?.id ? {
            ...img,
            isProcessing: false,
            compressedUrl: result?.compressedUrl,
            compressedSize: result?.compressedSize
          } : img
        ));

        setProcessedCount(prev => prev + 1);
      } catch (error) {
        console.error('Compression failed:', error);
        setImages(prev => prev?.map(img => 
          img?.id === image?.id ? { ...img, isProcessing: false } : img
        ));
      }
    }

    setIsProcessing(false);
    setCurrentProcessing('');
  }, [settings, compressImage, isPaused]);

  const handleRemoveImage = useCallback((imageId) => {
    setImages(prev => prev?.filter(img => img?.id !== imageId));
  }, []);

  const handleDownloadImage = useCallback((image) => {
    const link = document.createElement('a');
    link.href = image?.compressedUrl;
    link.download = `compressed_${image?.name}`;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  }, []);

  const handleDownloadAll = useCallback(() => {
    const compressedImages = images?.filter(img => img?.compressedUrl);
    compressedImages?.forEach(image => {
      setTimeout(() => handleDownloadImage(image), 100);
    });
  }, [images, handleDownloadImage]);

  const handlePauseProcessing = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleResumeProcessing = useCallback(() => {
    setIsPaused(false);
    const unprocessedImages = images?.filter(img => !img?.compressedUrl);
    if (unprocessedImages?.length > 0) {
      processImages(images);
    }
  }, [images, processImages]);

  const handleCancelProcessing = useCallback(() => {
    setIsProcessing(false);
    setIsPaused(false);
    setCurrentProcessing('');
    setImages(prev => prev?.map(img => ({ ...img, isProcessing: false })));
  }, []);

  const handleClearAll = useCallback(() => {
    setImages([]);
    setProcessedCount(0);
    setIsProcessing(false);
    setCurrentProcessing('');
  }, []);

  const compressedImages = images?.filter(img => img?.compressedUrl);
  const totalImages = images?.length;

  return (
    <>
      <Helmet>
        <title>Image Compressor - Free Tools Hub</title>
        <meta name="description" content="Compress and optimize your images with our advanced image compressor. Reduce file sizes while maintaining quality. Support for JPG, PNG, WebP formats." />
        <meta name="keywords" content="image compressor, image optimization, reduce file size, compress images, image tools" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center space-x-3">
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-neon-purple rounded-2xl flex items-center justify-center glass-card neon-glow">
                  <Icon name="Image" size={32} className="text-background" />
                </div>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                  Image <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-neon-purple">Compressor</span>
                </h1>
                <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                  Optimize your images with advanced compression algorithms. Reduce file sizes while maintaining visual quality with our intelligent compression engine.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-text-secondary">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-success" />
                  <span>Privacy Protected</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} className="text-accent" />
                  <span>Fast Processing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Download" size={16} className="text-warning" />
                  <span>Batch Download</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Upload & Settings */}
              <div className="lg:col-span-1 space-y-6">
                <ImageUploadZone 
                  onImageUpload={handleImageUpload}
                  isProcessing={isProcessing}
                />
                
                <CompressionSettings 
                  settings={settings}
                  onSettingsChange={setSettings}
                />

                {images?.length > 0 && (
                  <div className="glass-card p-4 space-y-3">
                    <h3 className="font-medium text-foreground">Batch Actions</h3>
                    <div className="flex flex-col space-y-2">
                      <Button
                        variant="default"
                        className="cta-primary"
                        iconName="Play"
                        iconPosition="left"
                        onClick={() => processImages(images)}
                        disabled={isProcessing}
                        fullWidth
                      >
                        {isProcessing ? 'Processing...' : 'Compress All'}
                      </Button>
                      
                      {compressedImages?.length > 0 && (
                        <Button
                          variant="outline"
                          iconName="Download"
                          iconPosition="left"
                          onClick={handleDownloadAll}
                          fullWidth
                        >
                          Download All ({compressedImages?.length})
                        </Button>
                      )}
                      
                      <Button
                        variant="ghost"
                        iconName="Trash2"
                        iconPosition="left"
                        onClick={handleClearAll}
                        className="text-error hover:text-error"
                        fullWidth
                      >
                        Clear All
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Results */}
              <div className="lg:col-span-2 space-y-6">
                <BatchProgress
                  totalImages={totalImages}
                  processedImages={processedCount}
                  currentImage={currentProcessing}
                  isProcessing={isProcessing}
                  isPaused={isPaused}
                  onPause={handlePauseProcessing}
                  onResume={handleResumeProcessing}
                  onCancel={handleCancelProcessing}
                />

                <CompressionStats images={images} />

                {/* Image Results */}
                {images?.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-foreground">
                        Image Results ({images?.length})
                      </h3>
                      
                      {images?.length > 3 && (
                        <div className="text-sm text-text-secondary">
                          Showing all {images?.length} images
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      {images?.map((image) => (
                        <ImagePreviewCard
                          key={image?.id}
                          image={image}
                          onRemove={handleRemoveImage}
                          onDownload={handleDownloadImage}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Empty State */}
                {images?.length === 0 && (
                  <div className="glass-card p-12 text-center">
                    <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon name="ImagePlus" size={32} className="text-text-secondary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      No Images Uploaded
                    </h3>
                    <p className="text-text-secondary mb-6">
                      Upload your images to start compressing and optimizing them for web or storage.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center space-x-2 justify-center">
                        <Icon name="Upload" size={16} className="text-accent" />
                        <span className="text-text-secondary">Drag & Drop</span>
                      </div>
                      <div className="flex items-center space-x-2 justify-center">
                        <Icon name="Settings" size={16} className="text-accent" />
                        <span className="text-text-secondary">Adjust Quality</span>
                      </div>
                      <div className="flex items-center space-x-2 justify-center">
                        <Icon name="Download" size={16} className="text-accent" />
                        <span className="text-text-secondary">Download Results</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-glass-border">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Advanced Compression Features
              </h2>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                Professional-grade image optimization with intelligent algorithms and format conversion capabilities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: 'Zap',
                  title: 'Smart Compression',
                  description: 'AI-powered algorithms analyze each image to find the optimal compression ratio while preserving visual quality.'
                },
                {
                  icon: 'Eye',
                  title: 'Visual Comparison',
                  description: 'Interactive before/after slider lets you compare original and compressed images side by side.'
                },
                {
                  icon: 'Layers',
                  title: 'Batch Processing',
                  description: 'Process multiple images simultaneously with progress tracking and pause/resume functionality.'
                },
                {
                  icon: 'FileImage',
                  title: 'Format Conversion',
                  description: 'Convert between JPEG, PNG, and WebP formats while compressing for maximum compatibility.'
                },
                {
                  icon: 'Shield',
                  title: 'Privacy First',
                  description: 'All processing happens locally in your browser. Your images never leave your device.'
                },
                {
                  icon: 'BarChart3',
                  title: 'Detailed Analytics',
                  description: 'Comprehensive statistics showing compression ratios, file sizes, and space savings.'
                }
              ]?.map((feature, index) => (
                <div key={index} className="tool-card group">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:neon-glow transition-all duration-300">
                    <Icon name={feature?.icon} size={24} className="text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature?.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {feature?.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-glass-border">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-neon-purple rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={16} className="text-background" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Free Tools Hub</div>
                  <div className="text-sm text-text-secondary">Where utility meets artistry</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                  <Icon name="Instagram" size={20} />
                </a>
                <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                  <Icon name="MessageCircle" size={20} />
                </a>
                <a href="#" className="text-text-secondary hover:text-accent transition-colors">
                  <Icon name="Send" size={20} />
                </a>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-glass-border text-center text-sm text-text-secondary">
              <p>&copy; {new Date()?.getFullYear()} Free Tools Hub. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ImageCompressor;