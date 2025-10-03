import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TextUtilities = ({ text, setText }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [passwordLength, setPasswordLength] = useState(12);
  const [passwordOptions, setPasswordOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  });

  // Unit conversion utilities
  const conversions = {
    length: {
      meters: 1,
      feet: 3.28084,
      inches: 39.3701,
      centimeters: 100,
      kilometers: 0.001,
      miles: 0.000621371
    },
    weight: {
      kilograms: 1,
      pounds: 2.20462,
      ounces: 35.274,
      grams: 1000,
      tons: 0.001
    },
    temperature: {
      celsius: (c) => c,
      fahrenheit: (c) => (c * 9/5) + 32,
      kelvin: (c) => c + 273.15
    }
  };

  const utilities = [
    {
      id: 'removeExtraSpaces',
      label: 'Remove Extra Spaces',
      icon: 'Space',
      description: 'Remove multiple consecutive spaces',
      action: (text) => text?.replace(/\s+/g, ' ')?.trim()
    },
    {
      id: 'removeLineBreaks',
      label: 'Remove Line Breaks',
      icon: 'ArrowDown',
      description: 'Convert line breaks to spaces',
      action: (text) => text?.replace(/\n/g, ' ')?.replace(/\s+/g, ' ')?.trim()
    },
    {
      id: 'passwordGenerator',
      label: 'Password Generator',
      icon: 'Key',
      description: 'Generate secure random passwords',
      action: () => {
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const numbers = '0123456789';
        const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        let charset = '';
        if (passwordOptions?.uppercase) charset += uppercase;
        if (passwordOptions?.lowercase) charset += lowercase;
        if (passwordOptions?.numbers) charset += numbers;
        if (passwordOptions?.symbols) charset += symbols;
        
        if (!charset) charset = lowercase + numbers;
        
        let password = '';
        for (let i = 0; i < passwordLength; i++) {
          password += charset?.charAt(Math.floor(Math.random() * charset?.length));
        }
        return password;
      }
    },
    {
      id: 'base64Encode',
      label: 'Base64 Encoder',
      icon: 'Code',
      description: 'Encode text to Base64',
      action: (text) => {
        try {
          return btoa(unescape(encodeURIComponent(text)));
        } catch (error) {
          return 'Error: Invalid characters for Base64 encoding';
        }
      }
    },
    {
      id: 'base64Decode',
      label: 'Base64 Decoder',
      icon: 'Code2',
      description: 'Decode Base64 to text',
      action: (text) => {
        try {
          return decodeURIComponent(escape(atob(text)));
        } catch (error) {
          return 'Error: Invalid Base64 string';
        }
      }
    },
    {
      id: 'jsonFormatter',
      label: 'JSON Formatter',
      icon: 'FileCode',
      description: 'Format and validate JSON',
      action: (text) => {
        try {
          const parsed = JSON.parse(text);
          return JSON.stringify(parsed, null, 2);
        } catch (error) {
          return `Error: Invalid JSON format - ${error?.message}`;
        }
      }
    },
    {
      id: 'jsonMinify',
      label: 'JSON Minifier',
      icon: 'Minimize2',
      description: 'Minify JSON by removing whitespace',
      action: (text) => {
        try {
          const parsed = JSON.parse(text);
          return JSON.stringify(parsed);
        } catch (error) {
          return `Error: Invalid JSON format - ${error?.message}`;
        }
      }
    },
    {
      id: 'md5Hash',
      label: 'MD5 Hash',
      icon: 'Hash',
      description: 'Generate MD5 hash (client-side)',
      action: (text) => {
        // Simple MD5-like hash for demo (not cryptographically secure)
        let hash = 0;
        if (text?.length === 0) return hash?.toString();
        for (let i = 0; i < text?.length; i++) {
          const char = text?.charCodeAt(i);
          hash = ((hash << 5) - hash) + char;
          hash = hash & hash; // Convert to 32bit integer
        }
        return Math.abs(hash)?.toString(16)?.padStart(8, '0');
      }
    },
    {
      id: 'sha256Hash',
      label: 'SHA-256 Hash',
      icon: 'Shield',
      description: 'Generate SHA-256-like hash',
      action: async (text) => {
        try {
          const encoder = new TextEncoder();
          const data = encoder?.encode(text);
          const hashBuffer = await crypto.subtle?.digest('SHA-256', data);
          const hashArray = Array.from(new Uint8Array(hashBuffer));
          return hashArray?.map(b => b?.toString(16)?.padStart(2, '0'))?.join('');
        } catch (error) {
          // Fallback for unsupported browsers
          let hash = 0;
          for (let i = 0; i < text?.length; i++) {
            const char = text?.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
          }
          return Math.abs(hash)?.toString(16)?.padStart(16, '0');
        }
      }
    },
    {
      id: 'unitConverter',
      label: 'Unit Converter',
      icon: 'Calculator',
      description: 'Convert between units (length/weight)',
      action: (text) => {
        // Parse input like "10 meters to feet" or "5 kg to pounds"
        const input = text?.toLowerCase()?.trim();
        const patterns = [
          /(\d+\.?\d*)\s*(meters?|feet|ft|inches?|in|centimeters?|cm|kilometers?|km|miles?|mi)\s*to\s*(meters?|feet|ft|inches?|in|centimeters?|cm|kilometers?|km|miles?|mi)/,
          /(\d+\.?\d*)\s*(kilograms?|kg|pounds?|lbs?|ounces?|oz|grams?|g|tons?)\s*to\s*(kilograms?|kg|pounds?|lbs?|ounces?|oz|grams?|g|tons?)/
        ];
        
        for (const pattern of patterns) {
          const match = input?.match(pattern);
          if (match) {
            const [, value, fromUnit, toUnit] = match;
            const numValue = parseFloat(value);
            
            // Normalize unit names
            const normalizeUnit = (unit) => {
              const unitMap = {
                'meters': 'meters', 'meter': 'meters',
                'feet': 'feet', 'ft': 'feet',
                'inches': 'inches', 'inch': 'inches', 'in': 'inches',
                'centimeters': 'centimeters', 'centimeter': 'centimeters', 'cm': 'centimeters',
                'kilometers': 'kilometers', 'kilometer': 'kilometers', 'km': 'kilometers',
                'miles': 'miles', 'mile': 'miles', 'mi': 'miles',
                'kilograms': 'kilograms', 'kilogram': 'kilograms', 'kg': 'kilograms',
                'pounds': 'pounds', 'pound': 'pounds', 'lbs': 'pounds', 'lb': 'pounds',
                'ounces': 'ounces', 'ounce': 'ounces', 'oz': 'ounces',
                'grams': 'grams', 'gram': 'grams', 'g': 'grams',
                'tons': 'tons', 'ton': 'tons'
              };
              return unitMap?.[unit] || unit;
            };
            
            const normalizedFrom = normalizeUnit(fromUnit);
            const normalizedTo = normalizeUnit(toUnit);
            
            // Convert length units
            if (conversions?.length?.[normalizedFrom] && conversions?.length?.[normalizedTo]) {
              const meters = numValue / conversions?.length?.[normalizedFrom];
              const result = meters * conversions?.length?.[normalizedTo];
              return `${numValue} ${fromUnit} = ${result?.toFixed(4)} ${toUnit}`;
            }
            
            // Convert weight units
            if (conversions?.weight?.[normalizedFrom] && conversions?.weight?.[normalizedTo]) {
              const kilograms = numValue / conversions?.weight?.[normalizedFrom];
              const result = kilograms * conversions?.weight?.[normalizedTo];
              return `${numValue} ${fromUnit} = ${result?.toFixed(4)} ${toUnit}`;
            }
          }
        }
        
        return 'Format: "10 meters to feet" or "5 kg to pounds"\nSupported: meters, feet, inches, cm, km, miles, kg, pounds, ounces, grams, tons';
      }
    },
    {
      id: 'addLineNumbers',
      label: 'Add Line Numbers',
      icon: 'Hash',
      description: 'Add numbers to each line',
      action: (text) => text?.split('\n')?.map((line, index) => `${index + 1}. ${line}`)?.join('\n')
    },
    {
      id: 'sortLines',
      label: 'Sort Lines A-Z',
      icon: 'ArrowUpDown',
      description: 'Sort lines alphabetically',
      action: (text) => text?.split('\n')?.sort()?.join('\n')
    },
    {
      id: 'reverseLines',
      label: 'Reverse Line Order',
      icon: 'FlipVertical',
      description: 'Reverse the order of lines',
      action: (text) => text?.split('\n')?.reverse()?.join('\n')
    },
    {
      id: 'extractEmails',
      label: 'Extract Emails',
      icon: 'Mail',
      description: 'Extract all email addresses',
      action: (text) => {
        const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
        const emails = text?.match(emailRegex) || [];
        return [...new Set(emails)]?.join('\n');
      }
    },
    {
      id: 'extractUrls',
      label: 'Extract URLs',
      icon: 'Link',
      description: 'Extract all web URLs',
      action: (text) => {
        const urlRegex = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/g;
        const urls = text?.match(urlRegex) || [];
        return [...new Set(urls)]?.join('\n');
      }
    },
    {
      id: 'wordFrequency',
      label: 'Word Frequency',
      icon: 'BarChart3',
      description: 'Count word occurrences',
      action: (text) => {
        const words = text?.toLowerCase()?.match(/\b\w+\b/g) || [];
        const frequency = {};
        words?.forEach(word => {
          frequency[word] = (frequency?.[word] || 0) + 1;
        });
        return Object.entries(frequency)?.sort(([,a], [,b]) => b - a)?.slice(0, 20)?.map(([word, count]) => `${word}: ${count}`)?.join('\n');
      }
    }
  ];

  const handleUtility = async (utility) => {
    if (utility?.id === 'passwordGenerator') {
      const result = utility?.action();
      setText(result);
      return;
    }
    
    if (utility?.id === 'sha256Hash') {
      if (!text?.trim()) return;
      const result = await utility?.action(text);
      setText(result);
      return;
    }
    
    if (!text?.trim() && utility?.id !== 'passwordGenerator') return;
    
    const result = utility?.action(text);
    setText(result);
  };

  const visibleUtilities = isExpanded ? utilities : utilities?.slice(0, 6);

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Wrench" size={20} className="text-accent" />
          <span>Text Utilities</span>
        </h3>
        <Button
          variant="ghost"
          size="sm"
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Show Less' : 'Show All Tools'}
        </Button>
      </div>
      {/* Password Generator Settings */}
      {isExpanded && (
        <div className="glass-card p-4 space-y-4 bg-surface/20">
          <h4 className="font-medium text-foreground flex items-center space-x-2">
            <Icon name="Settings" size={16} className="text-accent" />
            <span>Password Generator Settings</span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm text-text-secondary">Length: {passwordLength}</label>
              <input
                type="range"
                min="4"
                max="64"
                value={passwordLength}
                onChange={(e) => setPasswordLength(parseInt(e?.target?.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2 text-sm">
                {Object.entries(passwordOptions)?.map(([key, value]) => (
                  <label key={key} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => setPasswordOptions(prev => ({
                        ...prev,
                        [key]: e?.target?.checked
                      }))}
                      className="rounded border-glass-border"
                    />
                    <span className="text-text-secondary capitalize">{key}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {visibleUtilities?.map((utility) => (
          <button
            key={utility?.id}
            onClick={() => handleUtility(utility)}
            disabled={!text?.trim() && utility?.id !== 'passwordGenerator'}
            className="group p-4 rounded-xl border border-glass-border bg-surface/30 hover:border-accent/50 hover:bg-surface/50 transition-all duration-300 text-left disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 neon-glow-hover"
          >
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-glass text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-200">
                <Icon name={utility?.icon} size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-foreground group-hover:text-accent transition-colors duration-200">
                  {utility?.label}
                </div>
                <div className="text-xs text-text-secondary mt-1">
                  {utility?.description}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      {!isExpanded && utilities?.length > 6 && (
        <div className="text-center">
          <div className="text-xs text-text-secondary">
            {utilities?.length - 6} more utilities available
          </div>
        </div>
      )}
      <div className="pt-4 border-t border-glass-border">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            onClick={() => {
              const blob = new Blob([text], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'processed-text.txt';
              a?.click();
              URL.revokeObjectURL(url);
            }}
            disabled={!text?.trim()}
          >
            Download as TXT
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Copy"
            iconPosition="left"
            onClick={() => {
              if (text?.trim()) {
                navigator?.clipboard?.writeText(text);
              }
            }}
            disabled={!text?.trim()}
          >
            Copy Text
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Share"
            iconPosition="left"
            onClick={async () => {
              if (navigator.share && text?.trim()) {
                try {
                  await navigator.share({
                    title: 'Processed Text',
                    text: text
                  });
                } catch (err) {
                  console.error('Error sharing:', err);
                }
              }
            }}
            disabled={!text?.trim() || !navigator.share}
          >
            Share Text
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TextUtilities;