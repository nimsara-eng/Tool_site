import React from 'react';
import Icon from '../../../components/AppIcon';

const FormatSelector = ({ selectedFormat, onFormatChange, sourceFormat }) => {
  const formatOptions = [
    {
      id: 'pdf',
      name: 'PDF',
      icon: 'FileText',
      description: 'Portable Document Format',
      color: 'text-red-400'
    },
    {
      id: 'docx',
      name: 'Word',
      icon: 'FileType',
      description: 'Microsoft Word Document',
      color: 'text-blue-400'
    },
    {
      id: 'xlsx',
      name: 'Excel',
      icon: 'Sheet',
      description: 'Microsoft Excel Spreadsheet',
      color: 'text-green-400'
    },
    {
      id: 'pptx',
      name: 'PowerPoint',
      icon: 'Presentation',
      description: 'Microsoft PowerPoint',
      color: 'text-orange-400'
    },
    {
      id: 'jpg',
      name: 'JPEG',
      icon: 'Image',
      description: 'JPEG Image Format',
      color: 'text-purple-400'
    },
    {
      id: 'png',
      name: 'PNG',
      icon: 'Image',
      description: 'PNG Image Format',
      color: 'text-cyan-400'
    },
    {
      id: 'txt',
      name: 'Text',
      icon: 'FileText',
      description: 'Plain Text Document',
      color: 'text-gray-400'
    },
    {
      id: 'html',
      name: 'HTML',
      icon: 'Code',
      description: 'Web Page Format',
      color: 'text-yellow-400'
    }
  ];

  const availableFormats = formatOptions?.filter(format => format?.id !== sourceFormat);

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Convert to:
        </h3>
        <p className="text-text-secondary text-sm">
          Choose your desired output format
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {availableFormats?.map((format) => (
          <div
            key={format?.id}
            onClick={() => onFormatChange(format?.id)}
            className={`glass-card p-4 cursor-pointer transition-all duration-300 hover:scale-105 ${
              selectedFormat === format?.id
                ? 'neon-glow border-accent bg-accent/10' :'hover:border-accent/50'
            }`}
          >
            <div className="flex flex-col items-center space-y-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-surface/50 ${format?.color}`}>
                <Icon name={format?.icon} size={24} />
              </div>
              
              <div className="text-center">
                <h4 className={`font-semibold text-sm transition-colors duration-300 ${
                  selectedFormat === format?.id ? 'text-accent' : 'text-foreground'
                }`}>
                  {format?.name}
                </h4>
                <p className="text-xs text-text-secondary mt-1">
                  {format?.description}
                </p>
              </div>

              {selectedFormat === format?.id && (
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              )}
            </div>
          </div>
        ))}
      </div>
      {selectedFormat && (
        <div className="mt-6 p-4 glass-card">
          <div className="flex items-center space-x-3">
            <Icon name="ArrowRight" size={20} className="text-accent" />
            <span className="text-text-secondary">
              Converting to: <span className="text-accent font-semibold">{selectedFormat?.toUpperCase()}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormatSelector;