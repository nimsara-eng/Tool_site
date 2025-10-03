import React from 'react';
import Icon from '../../../components/AppIcon';


const ColorHistory = ({ history, onSelectColor, onClearHistory }) => {
  if (history?.length === 0) {
    return (
      <div className="glass-card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-surface rounded-lg flex items-center justify-center">
            <Icon name="History" size={16} className="text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Recent Colors</h3>
        </div>
        
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mx-auto mb-3">
            <Icon name="Clock" size={20} className="text-text-secondary" />
          </div>
          <p className="text-text-secondary text-sm">No recent colors yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-neon-purple rounded-lg flex items-center justify-center">
            <Icon name="History" size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Recent Colors</h3>
            <p className="text-sm text-text-secondary">{history?.length} colors</p>
          </div>
        </div>

        <button
          onClick={onClearHistory}
          className="p-2 text-text-secondary hover:text-error hover:bg-error/10 rounded-lg transition-all duration-300"
          title="Clear history"
        >
          <Icon name="Trash2" size={16} />
        </button>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
        {history?.slice(0, 16)?.map((color, index) => (
          <button
            key={index}
            onClick={() => onSelectColor(color)}
            className="group relative"
          >
            <div 
              className="w-12 h-12 rounded-lg border border-glass-border hover:neon-glow transition-all duration-300 cursor-pointer"
              style={{ backgroundColor: color?.hex }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            </div>
            
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="glass-card px-2 py-1 rounded text-xs font-mono text-foreground whitespace-nowrap">
                {color?.hex}
              </div>
            </div>
          </button>
        ))}
      </div>
      {history?.length > 16 && (
        <div className="mt-4 text-center">
          <p className="text-sm text-text-secondary">
            Showing 16 of {history?.length} recent colors
          </p>
        </div>
      )}
    </div>
  );
};

export default ColorHistory;