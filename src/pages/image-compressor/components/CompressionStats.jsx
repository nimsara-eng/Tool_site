import React from 'react';
import Icon from '../../../components/AppIcon';

const CompressionStats = ({ images }) => {
  const completedImages = images?.filter(img => img?.compressedSize);
  
  const totalOriginalSize = completedImages?.reduce((sum, img) => sum + img?.originalSize, 0);
  const totalCompressedSize = completedImages?.reduce((sum, img) => sum + img?.compressedSize, 0);
  const totalSavings = totalOriginalSize - totalCompressedSize;
  const averageCompression = totalOriginalSize > 0 ? 
    Math.round((totalSavings / totalOriginalSize) * 100) : 0;

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  if (completedImages?.length === 0) return null;

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-success/20 rounded-lg flex items-center justify-center">
          <Icon name="BarChart3" size={16} className="text-success" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">Compression Statistics</h3>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center p-4 bg-surface/50 rounded-lg">
          <div className="text-2xl font-bold text-success mb-1">
            {formatFileSize(totalSavings)}
          </div>
          <div className="text-sm text-text-secondary">Total Space Saved</div>
        </div>

        <div className="text-center p-4 bg-surface/50 rounded-lg">
          <div className="text-2xl font-bold text-accent mb-1">
            {averageCompression}%
          </div>
          <div className="text-sm text-text-secondary">Average Compression</div>
        </div>

        <div className="text-center p-4 bg-surface/50 rounded-lg">
          <div className="text-2xl font-bold text-warning mb-1">
            {completedImages?.length}
          </div>
          <div className="text-sm text-text-secondary">Images Processed</div>
        </div>
      </div>
      {/* Detailed Breakdown */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Size Breakdown</h4>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-text-secondary rounded-full"></div>
              <span className="text-sm text-text-secondary">Original Size</span>
            </div>
            <span className="text-sm font-medium text-foreground">
              {formatFileSize(totalOriginalSize)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-sm text-text-secondary">Compressed Size</span>
            </div>
            <span className="text-sm font-medium text-accent">
              {formatFileSize(totalCompressedSize)}
            </span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-glass-border">
            <div className="flex items-center space-x-2">
              <Icon name="TrendingDown" size={14} className="text-success" />
              <span className="text-sm font-medium text-success">Space Saved</span>
            </div>
            <span className="text-sm font-bold text-success">
              {formatFileSize(totalSavings)}
            </span>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-secondary">Compression Efficiency</span>
            <span className="text-success font-medium">{averageCompression}% reduction</span>
          </div>
          
          <div className="w-full bg-surface rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-success to-accent h-2 rounded-full transition-all duration-1000"
              style={{ width: `${averageCompression}%` }}
            ></div>
          </div>
        </div>
      </div>
      {/* Performance Insights */}
      <div className="space-y-3 pt-4 border-t border-glass-border">
        <h4 className="font-medium text-foreground">Performance Insights</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-center space-x-3 p-3 bg-surface/30 rounded-lg">
            <Icon name="Zap" size={16} className="text-accent" />
            <div>
              <div className="text-sm font-medium text-foreground">
                {averageCompression > 50 ? 'Excellent' : averageCompression > 30 ? 'Good' : 'Moderate'} Compression
              </div>
              <div className="text-xs text-text-secondary">
                {averageCompression > 50 ? 'Outstanding size reduction achieved' : 
                 averageCompression > 30 ? 'Good balance of size and quality': 'Consider adjusting quality settings'}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-surface/30 rounded-lg">
            <Icon name="Clock" size={16} className="text-warning" />
            <div>
              <div className="text-sm font-medium text-foreground">
                ~{Math.round(completedImages?.length * 1.5)}s Processing Time
              </div>
              <div className="text-xs text-text-secondary">
                Average time per image
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompressionStats;