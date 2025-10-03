import React, { useState, useCallback } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ImageUploadZone = ({ onImageUpload, isProcessing }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e) => {
    e?.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e?.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e?.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    const imageFiles = files?.filter(file => file?.type?.startsWith('image/'));
    
    if (imageFiles?.length > 0) {
      onImageUpload(imageFiles);
    }
  }, [onImageUpload]);

  const handleFileSelect = useCallback((e) => {
    const files = Array.from(e?.target?.files);
    if (files?.length > 0) {
      onImageUpload(files);
    }
  }, [onImageUpload]);

  return (
    <div className="glass-card p-8 text-center">
      <div
        className={`relative border-2 border-dashed rounded-xl p-12 transition-all duration-300 ${
          isDragOver
            ? 'border-accent bg-accent/5 neon-glow' :'border-glass-border hover:border-accent/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center space-y-6">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
            isDragOver ? 'bg-accent/20 neon-glow' : 'bg-surface'
          }`}>
            <Icon 
              name={isDragOver ? "Upload" : "Image"} 
              size={32} 
              className={isDragOver ? "text-accent" : "text-text-secondary"} 
            />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">
              {isDragOver ? "Drop your images here" : "Upload Images to Compress"}
            </h3>
            <p className="text-text-secondary">
              Drag & drop your images or click to browse
            </p>
            <p className="text-sm text-text-secondary">
              Supports: JPG, PNG, WebP, GIF • Max 10MB per file
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="default"
              className="cta-primary"
              iconName="Upload"
              iconPosition="left"
              disabled={isProcessing}
              onClick={() => document.getElementById('file-input')?.click()}
            >
              Choose Files
            </Button>
            
            <Button
              variant="outline"
              iconName="FolderOpen"
              iconPosition="left"
              disabled={isProcessing}
              onClick={() => {
                const input = document.getElementById('file-input');
                input.webkitdirectory = true;
                input?.click();
              }}
            >
              Select Folder
            </Button>
          </div>

          <input
            id="file-input"
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {isProcessing && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
              <span className="text-accent font-medium">Processing images...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploadZone;