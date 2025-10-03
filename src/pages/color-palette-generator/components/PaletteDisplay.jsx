import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import ColorSwatch from './ColorSwatch';

const PaletteDisplay = ({ palette, format, onCopyColor, onExportPalette }) => {
  const [exportFormat, setExportFormat] = useState('css');

  const exportFormats = [
    { id: 'css', name: 'CSS', icon: 'Code', extension: 'css' },
    { id: 'ase', name: 'Adobe ASE', icon: 'FileImage', extension: 'ase' },
    { id: 'aco', name: 'Adobe ACO', icon: 'Palette', extension: 'aco' },
    { id: 'json', name: 'JSON', icon: 'FileText', extension: 'json' }
  ];

  const formatOptions = [
    { id: 'hex', name: 'HEX', icon: 'Hash' },
    { id: 'rgb', name: 'RGB', icon: 'Circle' },
    { id: 'hsl', name: 'HSL', icon: 'Zap' },
    { id: 'cmyk', name: 'CMYK', icon: 'Printer' }
  ];

  const handleExport = () => {
    onExportPalette(exportFormat);
  };

  return (
    <div className="space-y-6">
      {/* Format Selector */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Color Format</h3>
          <div className="flex items-center space-x-2">
            {formatOptions?.map((option) => (
              <button
                key={option?.id}
                onClick={() => {}}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  format === option?.id
                    ? 'bg-accent text-primary neon-glow' :'bg-surface text-text-secondary hover:text-accent hover:bg-accent/10'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon name={option?.icon} size={14} />
                  <span>{option?.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Palette Grid */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-neon-green to-neon-purple rounded-lg flex items-center justify-center">
              <Icon name="Palette" size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Generated Palette</h3>
              <p className="text-sm text-text-secondary">{palette?.length} colors in harmony</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <select
              value={exportFormat}
              onChange={(e) => setExportFormat(e?.target?.value)}
              className="bg-input border border-glass-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            >
              {exportFormats?.map((format) => (
                <option key={format?.id} value={format?.id}>
                  {format?.name}
                </option>
              ))}
            </select>
            
            <button
              onClick={handleExport}
              className="cta-primary flex items-center space-x-2"
            >
              <Icon name="Download" size={16} />
              <span>Export</span>
            </button>
          </div>
        </div>

        {palette?.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {palette?.map((color, index) => (
              <ColorSwatch
                key={index}
                color={color}
                format={format}
                onCopy={onCopyColor}
                size="default"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Palette" size={24} className="text-text-secondary" />
            </div>
            <h4 className="text-lg font-medium text-foreground mb-2">No Palette Generated</h4>
            <p className="text-text-secondary">Select a base color and harmony type to generate your palette</p>
          </div>
        )}
      </div>
      {/* Palette Actions */}
      {palette?.length > 0 && (
        <div className="glass-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-surface hover:bg-accent/10 border border-glass-border hover:border-accent rounded-lg transition-all duration-300 text-sm">
                <Icon name="Heart" size={16} className="text-text-secondary" />
                <span className="text-text-secondary">Save Palette</span>
              </button>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-surface hover:bg-accent/10 border border-glass-border hover:border-accent rounded-lg transition-all duration-300 text-sm">
                <Icon name="Share2" size={16} className="text-text-secondary" />
                <span className="text-text-secondary">Share</span>
              </button>
            </div>

            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Icon name="Info" size={14} />
              <span>Click any color to copy its value</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaletteDisplay;