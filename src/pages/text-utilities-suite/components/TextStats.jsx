import React from 'react';
import Icon from '../../../components/AppIcon';

const TextStats = ({ stats }) => {
  const statItems = [
    {
      label: 'Words',
      value: stats?.words,
      icon: 'FileText',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Characters',
      value: stats?.characters,
      icon: 'Hash',
      color: 'text-neon-purple',
      bgColor: 'bg-purple-500/10'
    },
    {
      label: 'No Spaces',
      value: stats?.charactersNoSpaces,
      icon: 'Minus',
      color: 'text-neon-green',
      bgColor: 'bg-emerald-500/10'
    },
    {
      label: 'Sentences',
      value: stats?.sentences,
      icon: 'Circle',
      color: 'text-warning',
      bgColor: 'bg-orange-400/10'
    },
    {
      label: 'Paragraphs',
      value: stats?.paragraphs,
      icon: 'AlignLeft',
      color: 'text-error',
      bgColor: 'bg-red-400/10'
    }
  ];

  return (
    <div className="glass-card p-6 space-y-4">
      <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
        <Icon name="BarChart3" size={20} className="text-accent" />
        <span>Text Statistics</span>
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {statItems?.map((item, index) => (
          <div
            key={item?.label}
            className={`${item?.bgColor} rounded-xl p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-default`}
          >
            <div className="flex flex-col items-center space-y-2">
              <div className={`p-2 rounded-lg ${item?.bgColor} ${item?.color}`}>
                <Icon name={item?.icon} size={20} />
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${item?.color}`}>
                  {item?.value?.toLocaleString()}
                </div>
                <div className="text-xs text-text-secondary font-medium">
                  {item?.label}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="pt-4 border-t border-glass-border">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Reading Time:</span>
            <span className="text-foreground font-medium">
              {Math.ceil(stats?.words / 200)} min
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Speaking Time:</span>
            <span className="text-foreground font-medium">
              {Math.ceil(stats?.words / 150)} min
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextStats;