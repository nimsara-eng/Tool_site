import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const QRCustomization = ({ customization, onCustomizationChange }) => {
  const sizeOptions = [
    { value: 200, label: '200×200 (Small)' },
    { value: 300, label: '300×300 (Medium)' },
    { value: 400, label: '400×400 (Large)' },
    { value: 500, label: '500×500 (Extra Large)' },
    { value: 800, label: '800×800 (Print Quality)' }
  ];

  const colorPresets = [
    { name: 'Classic', fg: '#000000', bg: '#ffffff' },
    { name: 'Neon Cyan', fg: '#00d4ff', bg: '#0a0a0a' },
    { name: 'Neon Purple', fg: '#8b5cf6', bg: '#0a0a0a' },
    { name: 'Neon Green', fg: '#10b981', bg: '#0a0a0a' },
    { name: 'High Contrast', fg: '#ffffff', bg: '#000000' },
    { name: 'Subtle Gray', fg: '#374151', bg: '#f9fafb' }
  ];

  const handleColorPreset = (preset) => {
    onCustomizationChange({
      ...customization,
      foregroundColor: preset?.fg,
      backgroundColor: preset?.bg
    });
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center space-x-2">
        <Icon name="Palette" size={20} className="text-accent" />
        <h3 className="text-xl font-semibold text-foreground">Customization</h3>
      </div>
      {/* Size Selection */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">QR Code Size</label>
        <Select
          options={sizeOptions}
          value={customization?.size}
          onChange={(value) => onCustomizationChange({ ...customization, size: value })}
          placeholder="Select size"
        />
      </div>
      {/* Color Presets */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">Color Presets</label>
        <div className="grid grid-cols-2 gap-2">
          {colorPresets?.map((preset, index) => (
            <button
              key={index}
              onClick={() => handleColorPreset(preset)}
              className="flex items-center space-x-3 p-3 rounded-lg border border-glass-border hover:border-accent/50 transition-all duration-200 group"
            >
              <div className="flex space-x-1">
                <div 
                  className="w-4 h-4 rounded border border-glass-border"
                  style={{ backgroundColor: preset?.fg }}
                ></div>
                <div 
                  className="w-4 h-4 rounded border border-glass-border"
                  style={{ backgroundColor: preset?.bg }}
                ></div>
              </div>
              <span className="text-sm text-text-secondary group-hover:text-accent transition-colors">
                {preset?.name}
              </span>
            </button>
          ))}
        </div>
      </div>
      {/* Custom Colors */}
      <div className="space-y-4">
        <label className="text-sm font-medium text-foreground">Custom Colors</label>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs text-text-secondary">Foreground Color</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={customization?.foregroundColor}
                onChange={(e) => onCustomizationChange({
                  ...customization,
                  foregroundColor: e?.target?.value
                })}
                className="w-12 h-10 rounded-lg border border-glass-border bg-transparent cursor-pointer"
              />
              <Input
                type="text"
                value={customization?.foregroundColor}
                onChange={(e) => onCustomizationChange({
                  ...customization,
                  foregroundColor: e?.target?.value
                })}
                placeholder="#000000"
                className="flex-1 font-mono text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-text-secondary">Background Color</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={customization?.backgroundColor}
                onChange={(e) => onCustomizationChange({
                  ...customization,
                  backgroundColor: e?.target?.value
                })}
                className="w-12 h-10 rounded-lg border border-glass-border bg-transparent cursor-pointer"
              />
              <Input
                type="text"
                value={customization?.backgroundColor}
                onChange={(e) => onCustomizationChange({
                  ...customization,
                  backgroundColor: e?.target?.value
                })}
                placeholder="#ffffff"
                className="flex-1 font-mono text-sm"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Advanced Options */}
      <div className="space-y-4 pt-4 border-t border-glass-border">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">Advanced Options</label>
          <Icon name="Settings" size={16} className="text-text-secondary" />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Error Correction</span>
            <select 
              className="bg-surface border border-glass-border rounded-lg px-3 py-1 text-sm text-foreground"
              value={customization?.errorCorrection || 'M'}
              onChange={(e) => onCustomizationChange({
                ...customization,
                errorCorrection: e?.target?.value
              })}
            >
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Margin</span>
            <div className="flex items-center space-x-2">
              <input
                type="range"
                min="0"
                max="10"
                value={customization?.margin || 4}
                onChange={(e) => onCustomizationChange({
                  ...customization,
                  margin: parseInt(e?.target?.value)
                })}
                className="w-20"
              />
              <span className="text-sm text-accent font-mono w-8">
                {customization?.margin || 4}
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Tips */}
      <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <Icon name="Lightbulb" size={16} className="text-accent mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-accent">Pro Tips</p>
            <ul className="text-xs text-text-secondary space-y-1">
              <li>• Higher error correction allows for logo embedding</li>
              <li>• Ensure sufficient contrast between colors</li>
              <li>• Test QR codes before printing at small sizes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCustomization;