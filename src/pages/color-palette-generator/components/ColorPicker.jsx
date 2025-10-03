import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ColorPicker = ({ selectedColor, onColorChange }) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [inputValue, setInputValue] = useState(selectedColor?.hex || '#3B82F6');
  const canvasRef = useRef(null);
  const pickerRef = useRef(null);

  useEffect(() => {
    if (selectedColor?.hex) {
      setInputValue(selectedColor?.hex);
    }
  }, [selectedColor]);

  useEffect(() => {
    if (isPickerOpen && canvasRef?.current) {
      drawColorWheel();
    }
  }, [isPickerOpen]);

  const drawColorWheel = () => {
    const canvas = canvasRef?.current;
    const ctx = canvas?.getContext('2d');
    const centerX = canvas?.width / 2;
    const centerY = canvas?.height / 2;
    const radius = Math.min(centerX, centerY) - 10;

    // Clear canvas
    ctx?.clearRect(0, 0, canvas?.width, canvas?.height);

    // Draw color wheel
    for (let angle = 0; angle < 360; angle += 1) {
      const startAngle = (angle - 1) * Math.PI / 180;
      const endAngle = angle * Math.PI / 180;
      
      ctx?.beginPath();
      ctx?.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.lineWidth = 2;
      ctx.strokeStyle = `hsl(${angle}, 100%, 50%)`;
      ctx?.stroke();
    }

    // Draw inner circle for saturation/lightness
    const gradient = ctx?.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius - 20);
    gradient?.addColorStop(0, 'white');
    gradient?.addColorStop(1, 'transparent');
    
    ctx?.beginPath();
    ctx?.arc(centerX, centerY, radius - 20, 0, 2 * Math.PI);
    ctx.fillStyle = gradient;
    ctx?.fill();
  };

  const handleCanvasClick = (event) => {
    const canvas = canvasRef?.current;
    const rect = canvas?.getBoundingClientRect();
    const x = event?.clientX - rect?.left;
    const y = event?.clientY - rect?.top;
    
    const centerX = canvas?.width / 2;
    const centerY = canvas?.height / 2;
    
    const dx = x - centerX;
    const dy = y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    let angle = Math.atan2(dy, dx) * 180 / Math.PI;
    
    const hue = (angle + 360) % 360;
    const saturation = Math.min(distance / (Math.min(centerX, centerY) - 20) * 100, 100);
    const lightness = 50;
    
    const hex = hslToHex(hue, saturation, lightness);
    setInputValue(hex);
    handleColorUpdate(hex);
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

  const rgbToHsl = (r, g, b) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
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

  const handleColorUpdate = (hex) => {
    const rgb = hexToRgb(hex);
    if (rgb) {
      const hsl = rgbToHsl(rgb?.r, rgb?.g, rgb?.b);
      const cmyk = rgbToCmyk(rgb?.r, rgb?.g, rgb?.b);
      
      onColorChange({
        hex,
        rgb,
        hsl,
        cmyk,
        name: `Color ${hex}`
      });
    }
  };

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setInputValue(value);
    
    if (/^#[0-9A-F]{6}$/i?.test(value)) {
      handleColorUpdate(value);
    }
  };

  const generateRandomColor = () => {
    const randomHex = '#' + Math.floor(Math.random()*16777215)?.toString(16)?.padStart(6, '0');
    setInputValue(randomHex);
    handleColorUpdate(randomHex);
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-accent to-neon-green rounded-lg flex items-center justify-center">
          <Icon name="Pipette" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Color Picker</h3>
          <p className="text-sm text-text-secondary">Select your base color</p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div 
            className="w-16 h-16 rounded-xl border-2 border-glass-border cursor-pointer hover:neon-glow transition-all duration-300"
            style={{ backgroundColor: inputValue }}
            onClick={() => setIsPickerOpen(!isPickerOpen)}
          />
          
          <div className="flex-1">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="#3B82F6"
              className="w-full bg-input border border-glass-border rounded-lg px-4 py-3 text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300"
            />
          </div>
          
          <button
            onClick={generateRandomColor}
            className="p-3 bg-surface hover:bg-accent/10 border border-glass-border hover:border-accent rounded-lg transition-all duration-300 group"
          >
            <Icon name="Shuffle" size={20} className="text-text-secondary group-hover:text-accent" />
          </button>
        </div>

        {isPickerOpen && (
          <div ref={pickerRef} className="glass-card p-4 border border-glass-border rounded-xl">
            <canvas
              ref={canvasRef}
              width={200}
              height={200}
              onClick={handleCanvasClick}
              className="cursor-crosshair mx-auto block rounded-lg"
            />
            <div className="text-center mt-3">
              <button
                onClick={() => setIsPickerOpen(false)}
                className="text-sm text-accent hover:text-accent/80 transition-colors duration-200"
              >
                Close Picker
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-6 gap-2">
          {['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD']?.map((color) => (
            <button
              key={color}
              onClick={() => {
                setInputValue(color);
                handleColorUpdate(color);
              }}
              className="w-full h-8 rounded-lg border border-glass-border hover:neon-glow transition-all duration-300"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;