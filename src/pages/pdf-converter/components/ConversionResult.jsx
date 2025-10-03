import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConversionResult = ({ 
  convertedFile, 
  originalFileName, 
  targetFormat, 
  onDownload, 
  onReset,
  fileSize 
}) => {
  const formatInfo = {
    pdf: { icon: 'FileText', color: 'text-red-400', name: 'PDF Document' },
    docx: { icon: 'FileType', color: 'text-blue-400', name: 'Word Document' },
    xlsx: { icon: 'Sheet', color: 'text-green-400', name: 'Excel Spreadsheet' },
    pptx: { icon: 'Presentation', color: 'text-orange-400', name: 'PowerPoint Presentation' },
    jpg: { icon: 'Image', color: 'text-purple-400', name: 'JPEG Image' },
    png: { icon: 'Image', color: 'text-cyan-400', name: 'PNG Image' },
    txt: { icon: 'FileText', color: 'text-gray-400', name: 'Text Document' },
    html: { icon: 'Code', color: 'text-yellow-400', name: 'HTML Document' }
  };

  const currentFormat = formatInfo?.[targetFormat] || formatInfo?.pdf;
  const convertedFileName = `${originalFileName?.split('.')?.[0]}_converted.${targetFormat}`;

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="w-full space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto neon-glow">
          <Icon name="CheckCircle" size={32} className="text-accent" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Conversion Successful!
          </h3>
          <p className="text-text-secondary">
            Your file has been converted to {currentFormat?.name}
          </p>
        </div>
      </div>
      {/* File Preview */}
      <div className="glass-card p-6">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-surface/50 ${currentFormat?.color}`}>
            <Icon name={currentFormat?.icon} size={24} />
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-foreground truncate">
              {convertedFileName}
            </h4>
            <div className="flex items-center space-x-4 mt-1">
              <span className="text-sm text-text-secondary">
                {currentFormat?.name}
              </span>
              <span className="text-sm text-text-secondary">
                {formatFileSize(fileSize)}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-xs text-accent font-semibold">Ready</span>
          </div>
        </div>
      </div>
      {/* Conversion Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-4">
          <div className="flex items-center space-x-3">
            <Icon name="Clock" size={16} className="text-text-secondary" />
            <div>
              <p className="text-sm font-medium text-foreground">Processing Time</p>
              <p className="text-xs text-text-secondary">2.3 seconds</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-4">
          <div className="flex items-center space-x-3">
            <Icon name="Shield" size={16} className="text-text-secondary" />
            <div>
              <p className="text-sm font-medium text-foreground">Privacy</p>
              <p className="text-xs text-text-secondary">Processed locally</p>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          variant="default"
          className="flex-1 cta-primary"
          iconName="Download"
          iconPosition="left"
          onClick={onDownload}
        >
          Download File
        </Button>
        
        <Button
          variant="outline"
          className="flex-1"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={onReset}
        >
          Convert Another
        </Button>
      </div>
      {/* Additional Options */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Share2" size={16} className="text-text-secondary" />
            <span className="text-sm text-foreground">Share this tool</span>
          </div>
          <div className="flex space-x-2">
            <button className="w-8 h-8 rounded-lg bg-surface/50 flex items-center justify-center hover:bg-accent/20 transition-colors duration-200">
              <Icon name="Twitter" size={14} className="text-text-secondary hover:text-accent" />
            </button>
            <button className="w-8 h-8 rounded-lg bg-surface/50 flex items-center justify-center hover:bg-accent/20 transition-colors duration-200">
              <Icon name="Facebook" size={14} className="text-text-secondary hover:text-accent" />
            </button>
            <button className="w-8 h-8 rounded-lg bg-surface/50 flex items-center justify-center hover:bg-accent/20 transition-colors duration-200">
              <Icon name="Link" size={14} className="text-text-secondary hover:text-accent" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversionResult;