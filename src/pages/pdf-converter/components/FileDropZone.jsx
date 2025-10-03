import React, { useState, useCallback } from 'react';
import Icon from '../../../components/AppIcon';

const FileDropZone = ({ onFileSelect, acceptedFormats, isProcessing }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);

  const handleDragEnter = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragCounter(prev => prev + 1);
    if (e?.dataTransfer?.items && e?.dataTransfer?.items?.length > 0) {
      setIsDragOver(true);
    }
  }, []);

  const handleDragLeave = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragCounter(prev => prev - 1);
    if (dragCounter <= 1) {
      setIsDragOver(false);
    }
  }, [dragCounter]);

  const handleDragOver = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragOver(false);
    setDragCounter(0);

    const files = Array.from(e?.dataTransfer?.files);
    if (files?.length > 0) {
      onFileSelect(files?.[0]);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e) => {
    const files = Array.from(e?.target?.files);
    if (files?.length > 0) {
      onFileSelect(files?.[0]);
    }
  }, [onFileSelect]);

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
          isDragOver
            ? 'border-accent bg-accent/5 neon-glow scale-105' :'border-glass-border bg-surface/30 hover:border-accent/50'
        } ${isProcessing ? 'pointer-events-none opacity-50' : 'cursor-pointer'}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !isProcessing && document.getElementById('file-input')?.click()}
      >
        <input
          id="file-input"
          type="file"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.bmp,.tiff,.txt,.rtf"
          onChange={handleFileInput}
          className="hidden"
          disabled={isProcessing}
        />

        <div className="flex flex-col items-center space-y-4">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
            isDragOver ? 'bg-accent/20 text-accent' : 'bg-surface text-text-secondary'
          }`}>
            <Icon 
              name={isDragOver ? "Upload" : "FileText"} 
              size={32} 
              className={isDragOver ? "animate-bounce" : ""} 
            />
          </div>

          <div className="space-y-2">
            <h3 className={`text-lg font-semibold transition-colors duration-300 ${
              isDragOver ? 'text-accent' : 'text-foreground'
            }`}>
              {isDragOver ? 'Drop your file here' : 'Upload your file'}
            </h3>
            <p className="text-text-secondary text-sm">
              Drag and drop your file here, or click to browse
            </p>
            <p className="text-xs text-text-secondary opacity-75">
              Supports: PDF, Word, Excel, PowerPoint, Images, Text files
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            {acceptedFormats?.slice(0, 6)?.map((format) => (
              <span
                key={format}
                className="px-3 py-1 bg-surface/50 text-text-secondary text-xs rounded-full border border-glass-border"
              >
                {format?.toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        {isDragOver && (
          <div className="absolute inset-0 bg-accent/10 rounded-2xl flex items-center justify-center">
            <div className="text-accent font-semibold text-lg">
              Release to upload
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileDropZone;