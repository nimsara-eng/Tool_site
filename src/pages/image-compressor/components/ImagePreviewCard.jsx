import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ImagePreviewCard = ({ image, onRemove, onDownload }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const compressionRatio = image?.compressedSize ? 
    Math.round((1 - image?.compressedSize / image?.originalSize) * 100) : 0;

  const handleMouseDown = (e) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const updateSliderPosition = (e) => {
    if (containerRef?.current) {
      const rect = containerRef?.current?.getBoundingClientRect();
      const x = e?.clientX - rect?.left;
      const percentage = Math.max(0, Math.min(100, (x / rect?.width) * 100));
      setSliderPosition(percentage);
    }
  };

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <div className="glass-card p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
            <Icon name="Image" size={16} className="text-accent" />
          </div>
          <div>
            <h4 className="font-medium text-foreground truncate max-w-48">{image?.name}</h4>
            <p className="text-sm text-text-secondary">{image?.type}</p>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          iconName="X"
          onClick={() => onRemove(image?.id)}
          className="text-text-secondary hover:text-error"
        />
      </div>
      {/* Before/After Comparison */}
      {image?.compressedUrl && (
        <div 
          ref={containerRef}
          className="relative w-full h-64 rounded-lg overflow-hidden cursor-col-resize"
          onMouseDown={handleMouseDown}
        >
          {/* Original Image */}
          <div className="absolute inset-0">
            <Image
              src={image?.originalUrl}
              alt="Original"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-foreground">
              Original
            </div>
          </div>

          {/* Compressed Image */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <Image
              src={image?.compressedUrl}
              alt="Compressed"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 right-2 bg-accent/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-background">
              Compressed
            </div>
          </div>

          {/* Slider */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-accent neon-glow cursor-col-resize"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-accent rounded-full flex items-center justify-center neon-glow">
              <Icon name="Move" size={16} className="text-background" />
            </div>
          </div>
        </div>
      )}
      {/* Processing State */}
      {!image?.compressedUrl && image?.isProcessing && (
        <div className="w-full h-64 bg-surface rounded-lg flex items-center justify-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
            <div className="text-center">
              <p className="text-accent font-medium">Compressing...</p>
              <p className="text-sm text-text-secondary">Please wait while we optimize your image</p>
            </div>
          </div>
        </div>
      )}
      {/* Original Preview */}
      {!image?.compressedUrl && !image?.isProcessing && (
        <div className="w-full h-64 rounded-lg overflow-hidden">
          <Image
            src={image?.originalUrl}
            alt="Original"
            className="w-full h-full object-cover"
          />
        </div>
      )}
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="FileImage" size={14} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">Original Size</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{formatFileSize(image?.originalSize)}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={14} className="text-accent" />
            <span className="text-sm text-text-secondary">Compressed Size</span>
          </div>
          <p className="text-lg font-semibold text-accent">
            {image?.compressedSize ? formatFileSize(image?.compressedSize) : 'Processing...'}
          </p>
        </div>
      </div>
      {/* Compression Ratio */}
      {image?.compressedSize && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Size Reduction</span>
            <span className="text-sm font-semibold text-success">{compressionRatio}% smaller</span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-success to-accent h-2 rounded-full transition-all duration-500"
              style={{ width: `${compressionRatio}%` }}
            ></div>
          </div>
        </div>
      )}
      {/* Actions */}
      {image?.compressedUrl && (
        <div className="flex space-x-3 pt-2">
          <Button
            variant="default"
            className="flex-1 cta-primary"
            iconName="Download"
            iconPosition="left"
            onClick={() => onDownload(image)}
          >
            Download
          </Button>
          
          <Button
            variant="outline"
            iconName="Share"
            iconPosition="left"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'Compressed Image',
                  text: `Reduced size by ${compressionRatio}%`,
                  url: image?.compressedUrl
                });
              }
            }}
          >
            Share
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImagePreviewCard;