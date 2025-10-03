import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CaseConverter = ({ text, setText }) => {
  const [activeCase, setActiveCase] = useState(null);

  const caseOptions = [
    {
      id: 'uppercase',
      label: 'UPPERCASE',
      icon: 'ArrowUp',
      description: 'Convert all text to uppercase',
      transform: (text) => text?.toUpperCase(),
      example: 'HELLO WORLD'
    },
    {
      id: 'lowercase',
      label: 'lowercase',
      icon: 'ArrowDown',
      description: 'Convert all text to lowercase',
      transform: (text) => text?.toLowerCase(),
      example: 'hello world'
    },
    {
      id: 'titlecase',
      label: 'Title Case',
      icon: 'Type',
      description: 'Capitalize first letter of each word',
      transform: (text) => text?.replace(/\w\S*/g, (txt) => 
        txt?.charAt(0)?.toUpperCase() + txt?.substr(1)?.toLowerCase()
      ),
      example: 'Hello World'
    },
    {
      id: 'sentencecase',
      label: 'Sentence case',
      icon: 'FileText',
      description: 'Capitalize first letter of each sentence',
      transform: (text) => text?.toLowerCase()?.replace(/(^\w|\.\s+\w)/gm, (txt) => 
        txt?.toUpperCase()
      ),
      example: 'Hello world. This is a sentence.'
    },
    {
      id: 'camelcase',
      label: 'camelCase',
      icon: 'Code',
      description: 'Remove spaces and capitalize each word except first',
      transform: (text) => text?.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => 
        index === 0 ? word?.toLowerCase() : word?.toUpperCase()
      )?.replace(/\s+/g, ''),
      example: 'helloWorld'
    },
    {
      id: 'pascalcase',
      label: 'PascalCase',
      icon: 'Zap',
      description: 'Remove spaces and capitalize each word',
      transform: (text) => text?.replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => 
        word?.toUpperCase()
      )?.replace(/\s+/g, ''),
      example: 'HelloWorld'
    },
    {
      id: 'snakecase',
      label: 'snake_case',
      icon: 'Minus',
      description: 'Replace spaces with underscores and lowercase',
      transform: (text) => text?.toLowerCase()?.replace(/\s+/g, '_'),
      example: 'hello_world'
    },
    {
      id: 'kebabcase',
      label: 'kebab-case',
      icon: 'Minus',
      description: 'Replace spaces with hyphens and lowercase',
      transform: (text) => text?.toLowerCase()?.replace(/\s+/g, '-'),
      example: 'hello-world'
    }
  ];

  const handleCaseConversion = (option) => {
    if (!text?.trim()) return;
    
    const convertedText = option?.transform(text);
    setText(convertedText);
    setActiveCase(option?.id);
    
    // Reset active state after animation
    setTimeout(() => setActiveCase(null), 300);
  };

  const handleCopyCase = async (option) => {
    if (!text?.trim()) return;
    
    try {
      const convertedText = option?.transform(text);
      await navigator.clipboard?.writeText(convertedText);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <Icon name="RotateCcw" size={20} className="text-accent" />
          <span>Case Converter</span>
        </h3>
        <div className="text-xs text-text-secondary">
          {text?.trim() ? `${text?.length} characters` : 'Enter text to convert'}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {caseOptions?.map((option) => {
          const isActive = activeCase === option?.id;
          const previewText = text?.trim() ? option?.transform(text?.substring(0, 30)) + (text?.length > 30 ? '...' : '') : option?.example;
          
          return (
            <div
              key={option?.id}
              className={`group relative overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer ${
                isActive 
                  ? 'border-accent bg-accent/10 neon-glow scale-105' :'border-glass-border bg-surface/30 hover:border-accent/50 hover:bg-surface/50'
              }`}
              onClick={() => handleCaseConversion(option)}
            >
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg transition-colors duration-200 ${
                    isActive ? 'bg-accent text-primary' : 'bg-glass text-accent'
                  }`}>
                    <Icon name={option?.icon} size={16} />
                  </div>
                  <button
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleCopyCase(option);
                    }}
                    disabled={!text?.trim()}
                    className="p-1.5 rounded-lg text-text-secondary hover:text-accent hover:bg-surface/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Copy converted text"
                  >
                    <Icon name="Copy" size={12} />
                  </button>
                </div>
                
                <div>
                  <div className={`font-medium text-sm transition-colors duration-200 ${
                    isActive ? 'text-accent' : 'text-foreground group-hover:text-accent'
                  }`}>
                    {option?.label}
                  </div>
                  <div className="text-xs text-text-secondary mt-1">
                    {option?.description}
                  </div>
                </div>
                
                <div className="bg-input/50 rounded-lg p-2 min-h-[2.5rem] flex items-center">
                  <div className="text-xs text-text-secondary font-mono truncate">
                    {previewText}
                  </div>
                </div>
              </div>
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent animate-pulse pointer-events-none"></div>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2 pt-4 border-t border-glass-border">
        <Button
          variant="outline"
          size="sm"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={() => setText(text?.split('')?.reverse()?.join(''))}
          disabled={!text?.trim()}
        >
          Reverse Text
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="Shuffle"
          iconPosition="left"
          onClick={() => setText(text?.split(' ')?.sort(() => Math.random() - 0.5)?.join(' '))}
          disabled={!text?.trim()}
        >
          Shuffle Words
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="Filter"
          iconPosition="left"
          onClick={() => setText([...new Set(text.split('\n'))]?.join('\n'))}
          disabled={!text?.trim()}
        >
          Remove Duplicates
        </Button>
      </div>
    </div>
  );
};

export default CaseConverter;