import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ColorSwatch = ({ color, format, onCopy, size = 'default' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await onCopy(color?.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sizeClasses = {
    small: 'w-16 h-16',
    default: 'w-24 h-24',
    large: 'w-32 h-32'
  };

  return (
    <div className="glass-card p-4 group hover:neon-glow transition-all duration-300 tilt-hover">
      <div 
        className={`${sizeClasses?.[size]} rounded-xl mb-3 cursor-pointer relative overflow-hidden`}
        style={{ backgroundColor: color?.hex }}
        onClick={handleCopy}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="glass-card p-2 rounded-lg">
            <Icon 
              name={copied ? "Check" : "Copy"} 
              size={16} 
              className={copied ? "text-success" : "text-foreground"} 
            />
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <div className="text-sm font-medium text-foreground">
          {color?.name || 'Color'}
        </div>
        
        <div className="space-y-1">
          <button
            onClick={handleCopy}
            className="w-full text-left text-xs font-mono text-text-secondary hover:text-accent transition-colors duration-200 p-1 rounded hover:bg-surface/30"
          >
            {format === 'hex' && color?.hex}
            {format === 'rgb' && `rgb(${color?.rgb?.r}, ${color?.rgb?.g}, ${color?.rgb?.b})`}
            {format === 'hsl' && `hsl(${color?.hsl?.h}°, ${color?.hsl?.s}%, ${color?.hsl?.l}%)`}
            {format === 'cmyk' && `cmyk(${color?.cmyk?.c}%, ${color?.cmyk?.m}%, ${color?.cmyk?.y}%, ${color?.cmyk?.k}%)`}
          </button>
        </div>
      </div>
      {copied && (
        <div className="absolute -top-2 -right-2 glass-card px-2 py-1 rounded-lg">
          <span className="text-xs text-success font-medium">Copied!</span>
        </div>
      )}
    </div>
  );
};

export default ColorSwatch;