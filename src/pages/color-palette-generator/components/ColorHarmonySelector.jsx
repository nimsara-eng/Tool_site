import React from 'react';
import Icon from '../../../components/AppIcon';

const ColorHarmonySelector = ({ selectedHarmony, onHarmonyChange }) => {
  const harmonyTypes = [
    {
      id: 'monochromatic',
      name: 'Monochromatic',
      description: 'Variations of a single hue',
      icon: 'Circle'
    },
    {
      id: 'complementary',
      name: 'Complementary',
      description: 'Opposite colors on the wheel',
      icon: 'Zap'
    },
    {
      id: 'triadic',
      name: 'Triadic',
      description: 'Three evenly spaced colors',
      icon: 'Triangle'
    },
    {
      id: 'analogous',
      name: 'Analogous',
      description: 'Adjacent colors on the wheel',
      icon: 'Waves'
    },
    {
      id: 'tetradic',
      name: 'Tetradic',
      description: 'Four colors in two pairs',
      icon: 'Square'
    },
    {
      id: 'splitComplementary',
      name: 'Split Complementary',
      description: 'Base color plus two adjacent',
      icon: 'GitBranch'
    }
  ];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-neon-purple to-accent rounded-lg flex items-center justify-center">
          <Icon name="Palette" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Color Harmony</h3>
          <p className="text-sm text-text-secondary">Choose a color relationship</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {harmonyTypes?.map((harmony) => (
          <button
            key={harmony?.id}
            onClick={() => onHarmonyChange(harmony?.id)}
            className={`p-4 rounded-xl border transition-all duration-300 text-left group ${
              selectedHarmony === harmony?.id
                ? 'border-accent bg-accent/10 neon-glow' :'border-glass-border hover:border-accent/50 hover:bg-surface/30'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                selectedHarmony === harmony?.id
                  ? 'bg-accent text-primary' :'bg-surface text-text-secondary group-hover:text-accent'
              }`}>
                <Icon name={harmony?.icon} size={16} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className={`font-medium text-sm transition-colors duration-300 ${
                  selectedHarmony === harmony?.id ? 'text-accent' : 'text-foreground'
                }`}>
                  {harmony?.name}
                </div>
                <div className="text-xs text-text-secondary mt-1">
                  {harmony?.description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorHarmonySelector;