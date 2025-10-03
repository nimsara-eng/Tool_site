import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import ColorPicker from './components/ColorPicker';
import ColorHarmonySelector from './components/ColorHarmonySelector';
import PaletteDisplay from './components/PaletteDisplay';
import ColorHistory from './components/ColorHistory';

const ColorPaletteGenerator = () => {
  const [selectedColor, setSelectedColor] = useState({
    hex: '#3B82F6',
    rgb: { r: 59, g: 130, b: 246 },
    hsl: { h: 217, s: 91, l: 60 },
    cmyk: { c: 76, m: 47, y: 0, k: 4 },
    name: 'Blue'
  });
  
  const [selectedHarmony, setSelectedHarmony] = useState('complementary');
  const [generatedPalette, setGeneratedPalette] = useState([]);
  const [colorFormat, setColorFormat] = useState('hex');
  const [colorHistory, setColorHistory] = useState([]);

  useEffect(() => {
    // Load color history from localStorage
    const savedHistory = localStorage.getItem('colorHistory');
    if (savedHistory) {
      setColorHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    // Generate palette when color or harmony changes
    if (selectedColor) {
      generatePalette(selectedColor, selectedHarmony);
    }
  }, [selectedColor, selectedHarmony]);

  const generatePalette = (baseColor, harmonyType) => {
    const palette = [];
    const baseHsl = baseColor?.hsl;

    switch (harmonyType) {
      case 'monochromatic':
        for (let i = 0; i < 5; i++) {
          const lightness = Math.max(10, Math.min(90, baseHsl?.l + (i - 2) * 20));
          palette?.push(createColorFromHsl(baseHsl?.h, baseHsl?.s, lightness));
        }
        break;

      case 'complementary':
        palette?.push(baseColor);
        palette?.push(createColorFromHsl((baseHsl?.h + 180) % 360, baseHsl?.s, baseHsl?.l));
        palette?.push(createColorFromHsl(baseHsl?.h, baseHsl?.s, Math.max(10, baseHsl?.l - 30)));
        palette?.push(createColorFromHsl((baseHsl?.h + 180) % 360, baseHsl?.s, Math.max(10, baseHsl?.l - 30)));
        palette?.push(createColorFromHsl(baseHsl?.h, Math.max(10, baseHsl?.s - 30), baseHsl?.l));
        break;

      case 'triadic':
        palette?.push(baseColor);
        palette?.push(createColorFromHsl((baseHsl?.h + 120) % 360, baseHsl?.s, baseHsl?.l));
        palette?.push(createColorFromHsl((baseHsl?.h + 240) % 360, baseHsl?.s, baseHsl?.l));
        palette?.push(createColorFromHsl(baseHsl?.h, baseHsl?.s, Math.max(10, baseHsl?.l - 20)));
        palette?.push(createColorFromHsl((baseHsl?.h + 120) % 360, baseHsl?.s, Math.max(10, baseHsl?.l - 20)));
        break;

      case 'analogous':
        for (let i = -2; i <= 2; i++) {
          const hue = (baseHsl?.h + i * 30 + 360) % 360;
          palette?.push(createColorFromHsl(hue, baseHsl?.s, baseHsl?.l));
        }
        break;

      case 'tetradic':
        palette?.push(baseColor);
        palette?.push(createColorFromHsl((baseHsl?.h + 90) % 360, baseHsl?.s, baseHsl?.l));
        palette?.push(createColorFromHsl((baseHsl?.h + 180) % 360, baseHsl?.s, baseHsl?.l));
        palette?.push(createColorFromHsl((baseHsl?.h + 270) % 360, baseHsl?.s, baseHsl?.l));
        palette?.push(createColorFromHsl(baseHsl?.h, Math.max(10, baseHsl?.s - 20), baseHsl?.l));
        break;

      case 'splitComplementary':
        palette?.push(baseColor);
        palette?.push(createColorFromHsl((baseHsl?.h + 150) % 360, baseHsl?.s, baseHsl?.l));
        palette?.push(createColorFromHsl((baseHsl?.h + 210) % 360, baseHsl?.s, baseHsl?.l));
        palette?.push(createColorFromHsl(baseHsl?.h, baseHsl?.s, Math.max(10, baseHsl?.l - 25)));
        palette?.push(createColorFromHsl((baseHsl?.h + 150) % 360, baseHsl?.s, Math.max(10, baseHsl?.l - 25)));
        break;

      default:
        palette?.push(baseColor);
    }

    setGeneratedPalette(palette);
  };

  const createColorFromHsl = (h, s, l) => {
    const hex = hslToHex(h, s, l);
    const rgb = hexToRgb(hex);
    const cmyk = rgbToCmyk(rgb?.r, rgb?.g, rgb?.b);
    
    return {
      hex,
      rgb,
      hsl: { h: Math.round(h), s: Math.round(s), l: Math.round(l) },
      cmyk,
      name: `Color ${hex}`
    };
  };

  const hslToHex = (h, s, l) => {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color)?.toString(16)?.padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };

  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i?.exec(hex);
    return result ? {
      r: parseInt(result?.[1], 16),
      g: parseInt(result?.[2], 16),
      b: parseInt(result?.[3], 16)
    } : null;
  };

  const rgbToCmyk = (r, g, b) => {
    r /= 255;
    g /= 255;
    b /= 255;

    const k = 1 - Math.max(r, Math.max(g, b));
    const c = (1 - r - k) / (1 - k) || 0;
    const m = (1 - g - k) / (1 - k) || 0;
    const y = (1 - b - k) / (1 - k) || 0;

    return {
      c: Math.round(c * 100),
      m: Math.round(m * 100),
      y: Math.round(y * 100),
      k: Math.round(k * 100)
    };
  };

  const handleColorChange = (color) => {
    setSelectedColor(color);
    
    // Add to history
    const newHistory = [color, ...colorHistory?.filter(c => c?.hex !== color?.hex)]?.slice(0, 20);
    setColorHistory(newHistory);
    localStorage.setItem('colorHistory', JSON.stringify(newHistory));
  };

  const handleCopyColor = async (colorValue) => {
    try {
      await navigator.clipboard?.writeText(colorValue);
      return true;
    } catch (err) {
      console.error('Failed to copy color:', err);
      return false;
    }
  };

  const handleExportPalette = (format) => {
    let content = '';
    let filename = `palette-${Date.now()}`;
    let mimeType = 'text/plain';

    switch (format) {
      case 'css':
        content = `:root {\n${generatedPalette?.map((color, index) => 
          `  --color-${index + 1}: ${color?.hex};`
        )?.join('\n')}\n}`;
        filename += '.css';
        mimeType = 'text/css';
        break;

      case 'json':
        content = JSON.stringify({
          palette: generatedPalette?.map((color, index) => ({
            name: `color-${index + 1}`,
            hex: color?.hex,
            rgb: color?.rgb,
            hsl: color?.hsl,
            cmyk: color?.cmyk
          })),
          harmony: selectedHarmony,
          baseColor: selectedColor,
          createdAt: new Date()?.toISOString()
        }, null, 2);
        filename += '.json';
        mimeType = 'application/json';
        break;

      case 'ase': case'aco':
        content = `# ${format?.toUpperCase()} Export\n# Generated by Free Tools Hub\n\n${generatedPalette?.map(color => 
          `${color?.hex} - ${color?.name}`
        )?.join('\n')}`;
        filename += `.${format}`;
        break;

      default:
        content = generatedPalette?.map(color => color?.hex)?.join('\n');
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSelectFromHistory = (color) => {
    setSelectedColor(color);
  };

  const handleClearHistory = () => {
    setColorHistory([]);
    localStorage.removeItem('colorHistory');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-30"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-neon-purple/20 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-neon-green/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <Icon name="Palette" size={16} className="text-accent" />
              <span className="text-sm font-medium text-accent">Color Palette Generator</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Create Beautiful
              <span className="block text-transparent bg-gradient-to-r from-accent via-neon-purple to-neon-green bg-clip-text">
                Color Palettes
              </span>
            </h1>
            
            <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Generate harmonious color schemes with professional-grade tools. Perfect for designers, developers, and creative professionals who demand precision and beauty.
            </p>
          </div>
        </div>
      </section>
      {/* Main Content */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Controls */}
            <div className="lg:col-span-1 space-y-6">
              <ColorPicker 
                selectedColor={selectedColor}
                onColorChange={handleColorChange}
              />
              
              <ColorHarmonySelector
                selectedHarmony={selectedHarmony}
                onHarmonyChange={setSelectedHarmony}
              />
              
              <ColorHistory
                history={colorHistory}
                onSelectColor={handleSelectFromHistory}
                onClearHistory={handleClearHistory}
              />
            </div>

            {/* Right Column - Palette Display */}
            <div className="lg:col-span-2">
              <PaletteDisplay
                palette={generatedPalette}
                format={colorFormat}
                onCopyColor={handleCopyColor}
                onExportPalette={handleExportPalette}
              />
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Professional Color Tools
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Everything you need to create, manage, and export perfect color palettes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: 'Zap',
                title: 'Color Harmony',
                description: 'Generate palettes using proven color theory principles including complementary, triadic, and analogous schemes.'
              },
              {
                icon: 'Copy',
                title: 'One-Click Copy',
                description: 'Instantly copy color values in HEX, RGB, HSL, or CMYK formats with visual feedback and clipboard integration.'
              },
              {
                icon: 'Download',
                title: 'Export Options',
                description: 'Save your palettes in multiple formats including CSS, JSON, Adobe ASE, and ACO for seamless workflow integration.'
              },
              {
                icon: 'History',
                title: 'Color History',
                description: 'Keep track of your recent colors with persistent storage and quick access to previously used shades.'
              },
              {
                icon: 'Pipette',
                title: 'Advanced Picker',
                description: 'Interactive color wheel with precise selection, random generation, and preset color swatches for quick access.'
              },
              {
                icon: 'Palette',
                title: 'Format Support',
                description: 'Work with all major color formats and convert between HEX, RGB, HSL, and CMYK with real-time updates.'
              }
            ]?.map((feature, index) => (
              <div key={index} className="tool-card group">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-neon-purple rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon name={feature?.icon} size={24} className="text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature?.title}
                </h3>
                
                <p className="text-text-secondary leading-relaxed">
                  {feature?.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-card border-t border-glass-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-neon-purple rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={16} className="text-primary" />
              </div>
              <span className="text-lg font-bold text-foreground">Free Tools Hub</span>
            </div>
            
            <p className="text-text-secondary mb-6">
              Where utility meets artistry - Professional tools for modern workflows
            </p>
            
            <div className="flex items-center justify-center space-x-6">
              {[
                { name: 'Zedge', icon: 'Globe' },
                { name: 'Instagram', icon: 'Instagram' },
                { name: 'Threads', icon: 'MessageCircle' },
                { name: 'Telegram', icon: 'Send' }
              ]?.map((social) => (
                <a
                  key={social?.name}
                  href="#"
                  className="text-text-secondary hover:text-accent transition-colors duration-300"
                >
                  <Icon name={social?.icon} size={20} />
                </a>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-glass-border">
              <p className="text-sm text-text-secondary">
                © {new Date()?.getFullYear()} Free Tools Hub. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ColorPaletteGenerator;