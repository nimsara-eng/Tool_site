import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const TextEditor = ({ text, setText, onStatsUpdate }) => {
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const words = text?.trim() === '' ? 0 : text?.trim()?.split(/\s+/)?.length;
    const characters = text?.length;
    const charactersNoSpaces = text?.replace(/\s/g, '')?.length;
    const sentences = text?.trim() === '' ? 0 : text?.split(/[.!?]+/)?.filter(s => s?.trim()?.length > 0)?.length;
    const paragraphs = text?.trim() === '' ? 0 : text?.split(/\n\s*\n/)?.filter(p => p?.trim()?.length > 0)?.length;

    onStatsUpdate({
      words,
      characters,
      charactersNoSpaces,
      sentences,
      paragraphs
    });
  }, [text, onStatsUpdate]);

  const handleClear = () => {
    setText('');
  };

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard?.readText();
      setText(clipboardText);
    } catch (err) {
      console.error('Failed to read clipboard:', err);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(text);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
          <Icon name="Type" size={20} className="text-accent" />
          <span>Text Editor</span>
        </h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={handlePaste}
            className="p-2 rounded-lg text-text-secondary hover:text-accent hover:bg-surface/50 transition-all duration-200 neon-glow-hover"
            title="Paste from clipboard"
          >
            <Icon name="Clipboard" size={16} />
          </button>
          <button
            onClick={handleCopy}
            disabled={!text}
            className="p-2 rounded-lg text-text-secondary hover:text-accent hover:bg-surface/50 transition-all duration-200 neon-glow-hover disabled:opacity-50 disabled:cursor-not-allowed"
            title="Copy to clipboard"
          >
            <Icon name="Copy" size={16} />
          </button>
          <button
            onClick={handleClear}
            disabled={!text}
            className="p-2 rounded-lg text-text-secondary hover:text-error hover:bg-error/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Clear text"
          >
            <Icon name="Trash2" size={16} />
          </button>
        </div>
      </div>
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e?.target?.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Start typing or paste your text here..."
          className={`w-full h-64 p-4 bg-input border rounded-xl text-foreground placeholder-text-secondary resize-none transition-all duration-300 focus:outline-none scrollbar-thin ${
            isFocused 
              ? 'border-accent shadow-lg neon-glow' 
              : 'border-border hover:border-accent/50'
          }`}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)'
          }}
        />
        
        {isFocused && (
          <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-neon-purple/20 rounded-xl blur opacity-50 -z-10 animate-pulse"></div>
        )}
      </div>
      <div className="text-xs text-text-secondary">
        <p className="flex items-center space-x-1">
          <Icon name="Info" size={12} />
          <span>Real-time text analysis • Supports all languages • Auto-save enabled</span>
        </p>
      </div>
    </div>
  );
};

export default TextEditor;