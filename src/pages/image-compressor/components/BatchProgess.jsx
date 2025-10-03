import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BatchProgress = ({ 
  totalImages, 
  processedImages, 
  currentImage, 
  isProcessing, 
  onPause, 
  onResume, 
  onCancel,
  isPaused 
}) => {
  const progress = totalImages > 0 ? (processedImages / totalImages) * 100 : 0;
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const estimatedTimeRemaining = totalImages > processedImages ? 
    Math.round((totalImages - processedImages) * 2) : 0;

  if (!isProcessing && processedImages === 0) return null;

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
            <Icon 
              name={isPaused ? "Pause" : "Zap"} 
              size={16} 
              className="text-accent" 
            />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              {isPaused ? 'Processing Paused' : 'Batch Processing'}
            </h3>
            <p className="text-sm text-text-secondary">
              {processedImages} of {totalImages} images completed
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isProcessing && !isPaused && (
            <Button
              variant="outline"
              size="sm"
              iconName="Pause"
              onClick={onPause}
            >
              Pause
            </Button>
          )}
          
          {isPaused && (
            <Button
              variant="default"
              size="sm"
              iconName="Play"
              onClick={onResume}
              className="cta-primary"
            >
              Resume
            </Button>
          )}
          
          <Button
            variant="destructive"
            size="sm"
            iconName="X"
            onClick={onCancel}
          >
            Cancel
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Progress</span>
          <span className="text-accent font-mono">{Math.round(progress)}%</span>
        </div>
        
        <div className="w-full bg-surface rounded-full h-3 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-accent to-neon-purple rounded-full transition-all duration-500 relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Current Processing */}
      {currentImage && !isPaused && (
        <div className="flex items-center space-x-3 p-3 bg-surface/50 rounded-lg">
          <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              Processing: {currentImage}
            </p>
            <p className="text-xs text-text-secondary">
              Estimated time remaining: {formatTime(estimatedTimeRemaining)}
            </p>
          </div>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4 pt-2 border-t border-glass-border">
        <div className="text-center">
          <div className="text-lg font-semibold text-success">{processedImages}</div>
          <div className="text-xs text-text-secondary">Completed</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-semibold text-warning">{totalImages - processedImages}</div>
          <div className="text-xs text-text-secondary">Remaining</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-semibold text-accent">{totalImages}</div>
          <div className="text-xs text-text-secondary">Total</div>
        </div>
      </div>

      {/* Completion Message */}
      {processedImages === totalImages && totalImages > 0 && (
        <div className="flex items-center space-x-3 p-3 bg-success/10 border border-success/20 rounded-lg">
          <Icon name="CheckCircle" size={20} className="text-success" />
          <div>
            <p className="text-sm font-medium text-success">All images processed successfully!</p>
            <p className="text-xs text-text-secondary">Ready for download</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchProgress;