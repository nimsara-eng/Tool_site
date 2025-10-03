import React from 'react';
import Icon from '../../../components/AppIcon';

const CompressionSettings = ({ settings, onSettingsChange }) => {
  const qualityLevels = [
    { value: 0.9, label: 'High Quality', description: 'Minimal compression, best quality' },
    { value: 0.7, label: 'Balanced', description: 'Good balance of size and quality' },
    { value: 0.5, label: 'Medium', description: 'Moderate compression' },
    { value: 0.3, label: 'High Compression', description: 'Maximum size reduction' }
  ];

  const formatOptions = [
    { value: 'original', label: 'Keep Original', icon: 'FileImage' },
    { value: 'jpeg', label: 'JPEG', icon: 'FileImage' },
    { value: 'png', label: 'PNG', icon: 'FileImage' },
    { value: 'webp', label: 'WebP', icon: 'Zap' }
  ];

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center">
          <Icon name="Settings" size={16} className="text-accent" />
        </div>
        <h3 className="text-lg font-semibold text-foreground">Compression Settings</h3>
      </div>
      {/* Quality Settings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">Quality Level</label>
          <span className="text-sm text-accent font-mono">{Math.round(settings?.quality * 100)}%</span>
        </div>
        
        <div className="space-y-3">
          {qualityLevels?.map((level) => (
            <button
              key={level?.value}
              onClick={() => onSettingsChange({ ...settings, quality: level?.value })}
              className={`w-full p-3 rounded-lg border transition-all duration-200 text-left ${
                settings?.quality === level?.value
                  ? 'border-accent bg-accent/10 neon-glow' :'border-glass-border hover:border-accent/50 hover:bg-surface/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-foreground">{level?.label}</div>
                  <div className="text-sm text-text-secondary">{level?.description}</div>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 transition-colors ${
                  settings?.quality === level?.value
                    ? 'border-accent bg-accent' :'border-glass-border'
                }`}>
                  {settings?.quality === level?.value && (
                    <div className="w-full h-full rounded-full bg-accent scale-50"></div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Custom Quality Slider */}
        <div className="pt-2">
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={settings?.quality}
            onChange={(e) => onSettingsChange({ ...settings, quality: parseFloat(e?.target?.value) })}
            className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, var(--color-accent) 0%, var(--color-accent) ${settings?.quality * 100}%, var(--color-surface) ${settings?.quality * 100}%, var(--color-surface) 100%)`
            }}
          />
        </div>
      </div>
      {/* Output Format */}
      <div className="space-y-4">
        <label className="text-sm font-medium text-foreground">Output Format</label>
        <div className="grid grid-cols-2 gap-3">
          {formatOptions?.map((format) => (
            <button
              key={format?.value}
              onClick={() => onSettingsChange({ ...settings, format: format?.value })}
              className={`p-3 rounded-lg border transition-all duration-200 ${
                settings?.format === format?.value
                  ? 'border-accent bg-accent/10 neon-glow' :'border-glass-border hover:border-accent/50 hover:bg-surface/50'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Icon 
                  name={format?.icon} 
                  size={16} 
                  className={settings?.format === format?.value ? 'text-accent' : 'text-text-secondary'} 
                />
                <span className={`text-sm font-medium ${
                  settings?.format === format?.value ? 'text-accent' : 'text-foreground'
                }`}>
                  {format?.label}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Advanced Options */}
      <div className="space-y-4">
        <label className="text-sm font-medium text-foreground">Advanced Options</label>
        
        <div className="space-y-3">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings?.preserveMetadata}
              onChange={(e) => onSettingsChange({ ...settings, preserveMetadata: e?.target?.checked })}
              className="w-4 h-4 rounded border-glass-border bg-surface text-accent focus:ring-accent focus:ring-2"
            />
            <div>
              <div className="text-sm font-medium text-foreground">Preserve Metadata</div>
              <div className="text-xs text-text-secondary">Keep EXIF data and other metadata</div>
            </div>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings?.progressive}
              onChange={(e) => onSettingsChange({ ...settings, progressive: e?.target?.checked })}
              className="w-4 h-4 rounded border-glass-border bg-surface text-accent focus:ring-accent focus:ring-2"
            />
            <div>
              <div className="text-sm font-medium text-foreground">Progressive JPEG</div>
              <div className="text-xs text-text-secondary">Better loading experience for web</div>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default CompressionSettings;