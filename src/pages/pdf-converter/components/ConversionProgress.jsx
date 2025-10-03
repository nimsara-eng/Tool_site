import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';

const ConversionProgress = ({ isProcessing, progress, fileName, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [animatedProgress, setAnimatedProgress] = useState(0);

  const steps = [
    { name: 'Analyzing file', icon: 'Search' },
    { name: 'Processing content', icon: 'Cpu' },
    { name: 'Converting format', icon: 'RefreshCw' },
    { name: 'Finalizing output', icon: 'CheckCircle' }
  ];

  useEffect(() => {
    if (isProcessing) {
      const stepProgress = Math.floor(progress / 25);
      setCurrentStep(Math.min(stepProgress, steps?.length - 1));
      
      // Animate progress bar
      const timer = setTimeout(() => {
        setAnimatedProgress(progress);
      }, 100);
      
      return () => clearTimeout(timer);
    } else {
      setCurrentStep(0);
      setAnimatedProgress(0);
    }
  }, [isProcessing, progress, steps?.length]);

  useEffect(() => {
    if (progress >= 100 && isProcessing) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [progress, isProcessing, onComplete]);

  if (!isProcessing && progress === 0) {
    return null;
  }

  return (
    <div className="w-full glass-card p-6">
      <div className="space-y-6">
        {/* File Info */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
            <Icon name="File" size={20} className="text-accent" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground">Converting File</h4>
            <p className="text-sm text-text-secondary truncate max-w-xs">
              {fileName}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Progress</span>
            <span className="text-sm font-semibold text-accent">
              {Math.round(animatedProgress)}%
            </span>
          </div>
          
          <div className="w-full bg-surface rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-neon-purple transition-all duration-500 ease-out relative"
              style={{ width: `${animatedProgress}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {steps?.map((step, index) => (
            <div
              key={index}
              className={`flex items-center space-x-3 transition-all duration-300 ${
                index <= currentStep ? 'opacity-100' : 'opacity-40'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                index < currentStep
                  ? 'bg-accent text-primary'
                  : index === currentStep
                  ? 'bg-accent/20 text-accent' :'bg-surface text-text-secondary'
              }`}>
                {index < currentStep ? (
                  <Icon name="Check" size={16} />
                ) : (
                  <Icon 
                    name={step?.icon} 
                    size={16} 
                    className={index === currentStep ? 'animate-spin' : ''} 
                  />
                )}
              </div>
              
              <span className={`text-sm transition-colors duration-300 ${
                index <= currentStep ? 'text-foreground' : 'text-text-secondary'
              }`}>
                {step?.name}
              </span>

              {index === currentStep && (
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-accent rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-1 h-1 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {progress >= 100 && (
          <div className="flex items-center justify-center space-x-2 text-accent">
            <Icon name="CheckCircle" size={20} />
            <span className="font-semibold">Conversion Complete!</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversionProgress;