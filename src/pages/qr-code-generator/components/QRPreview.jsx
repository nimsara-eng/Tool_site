import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QRPreview = ({ 
  qrCodeData, 
  customization, 
  onDownload, 
  isGenerating 
}) => {
  const generateQRCode = () => {
    if (!qrCodeData) return null;

    // Mock QR code generation - in real app would use QR library
    const canvas = document.createElement('canvas');
    const ctx = canvas?.getContext('2d');
    const size = customization?.size;
    
    canvas.width = size;
    canvas.height = size;
    
    // Create QR pattern
    ctx.fillStyle = customization?.backgroundColor;
    ctx?.fillRect(0, 0, size, size);
    
    ctx.fillStyle = customization?.foregroundColor;
    
    // Simple QR-like pattern for demo
    const moduleSize = size / 25;
    for (let i = 0; i < 25; i++) {
      for (let j = 0; j < 25; j++) {
        if ((i + j) % 3 === 0 || (i * j) % 7 === 0) {
          ctx?.fillRect(i * moduleSize, j * moduleSize, moduleSize, moduleSize);
        }
      }
    }
    
    // Add corner squares
    const cornerSize = moduleSize * 7;
    ctx?.fillRect(0, 0, cornerSize, cornerSize);
    ctx?.fillRect(size - cornerSize, 0, cornerSize, cornerSize);
    ctx?.fillRect(0, size - cornerSize, cornerSize, cornerSize);
    
    // Clear inner corners
    ctx.fillStyle = customization?.backgroundColor;
    const innerSize = moduleSize * 5;
    const offset = moduleSize;
    ctx?.fillRect(offset, offset, innerSize, innerSize);
    ctx?.fillRect(size - cornerSize + offset, offset, innerSize, innerSize);
    ctx?.fillRect(offset, size - cornerSize + offset, innerSize, innerSize);
    
    return canvas?.toDataURL('image/png');
  };

  const qrImage = generateQRCode();

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Eye" size={20} className="text-accent" />
          <span>Preview</span>
        </h3>
        {qrCodeData && (
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span>Ready to download</span>
          </div>
        )}
      </div>
      <div className="relative">
        <div className="aspect-square bg-surface rounded-xl border border-glass-border overflow-hidden flex items-center justify-center">
          {isGenerating ? (
            <div className="flex flex-col items-center space-y-4">
              <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin"></div>
              <p className="text-text-secondary">Generating QR Code...</p>
            </div>
          ) : qrImage ? (
            <div className="relative group">
              <img 
                src={qrImage} 
                alt="Generated QR Code" 
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                style={{ 
                  maxWidth: `${customization?.size}px`, 
                  maxHeight: `${customization?.size}px` 
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-4 text-text-secondary">
              <Icon name="QrCode" size={48} className="opacity-50" />
              <p className="text-center">
                Enter data above to generate<br />your QR code
              </p>
            </div>
          )}
        </div>

        {qrImage && (
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="glass px-3 py-1 rounded-full">
              <span className="text-xs text-accent font-medium">
                {customization?.size}×{customization?.size}
              </span>
            </div>
          </div>
        )}
      </div>
      {qrCodeData && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Download Options</span>
            <div className="flex items-center space-x-2 text-xs text-text-secondary">
              <Icon name="Download" size={14} />
              <span>Multiple formats</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDownload('png')}
              iconName="Image"
              iconPosition="left"
              className="neon-glow-hover"
            >
              PNG
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDownload('svg')}
              iconName="Code"
              iconPosition="left"
              className="neon-glow-hover"
            >
              SVG
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDownload('pdf')}
              iconName="FileText"
              iconPosition="left"
              className="neon-glow-hover"
            >
              PDF
            </Button>
          </div>

          <Button
            variant="default"
            fullWidth
            onClick={() => onDownload('png')}
            iconName="Download"
            iconPosition="left"
            className="cta-primary"
          >
            Download QR Code
          </Button>
        </div>
      )}
      {qrCodeData && (
        <div className="pt-4 border-t border-glass-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Data encoded:</span>
            <span className="text-accent font-mono text-xs truncate max-w-32">
              {qrCodeData?.length > 20 ? `${qrCodeData?.substring(0, 20)}...` : qrCodeData}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-text-secondary">Error correction:</span>
            <span className="text-success">Medium (15%)</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRPreview;