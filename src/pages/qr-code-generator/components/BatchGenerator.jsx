import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const BatchGenerator = ({ customization, onBatchGenerate }) => {
  const [batchData, setBatchData] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCodes, setGeneratedCodes] = useState([]);

  const handleBatchGenerate = async () => {
    if (!batchData?.trim()) return;

    setIsGenerating(true);
    
    // Split data by lines and filter empty lines
    const lines = batchData?.split('\n')?.filter(line => line?.trim());
    
    // Simulate batch generation
    const codes = lines?.map((line, index) => ({
      id: index + 1,
      data: line?.trim(),
      generated: true,
      timestamp: new Date()?.toLocaleTimeString()
    }));

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setGeneratedCodes(codes);
    setIsGenerating(false);
    onBatchGenerate(codes);
  };

  const handleDownloadAll = () => {
    // Simulate downloading all QR codes as ZIP
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,QR Codes Generated Successfully';
    link.download = `qr-codes-batch-${Date.now()}.zip`;
    link?.click();
  };

  const handleClearAll = () => {
    setBatchData('');
    setGeneratedCodes([]);
  };

  const exampleData = `https://freetoolshub.com
contact@example.com
+1234567890
WiFi Password: MySecurePassword123
Meeting Room A - Conference at 2 PM
https://github.com/username
Emergency Contact: John Doe
Product Code: FTH-2024-001`;

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="Layers" size={20} className="text-accent" />
          <h3 className="text-xl font-semibold text-foreground">Batch Generator</h3>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Zap" size={16} />
          <span>Generate multiple QR codes</span>
        </div>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Batch Data (One per line)
          </label>
          <textarea
            value={batchData}
            onChange={(e) => setBatchData(e?.target?.value)}
            placeholder="Enter data for multiple QR codes, one per line..."
            className="w-full h-32 bg-surface border border-glass-border rounded-lg px-3 py-2 text-foreground placeholder-text-secondary resize-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
          />
          <p className="text-xs text-text-secondary">
            {batchData?.split('\n')?.filter(line => line?.trim())?.length} items ready to generate
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setBatchData(exampleData)}
            iconName="FileText"
            iconPosition="left"
          >
            Load Example
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearAll}
            iconName="Trash2"
            iconPosition="left"
          >
            Clear All
          </Button>
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-glass-border">
        <div className="text-sm text-text-secondary">
          {generatedCodes?.length > 0 && (
            <span className="text-success">
              ✓ {generatedCodes?.length} QR codes generated
            </span>
          )}
        </div>
        
        <div className="flex space-x-2">
          {generatedCodes?.length > 0 && (
            <Button
              variant="outline"
              onClick={handleDownloadAll}
              iconName="Download"
              iconPosition="left"
              className="neon-glow-hover"
            >
              Download All
            </Button>
          )}
          <Button
            variant="default"
            onClick={handleBatchGenerate}
            disabled={!batchData?.trim() || isGenerating}
            loading={isGenerating}
            iconName="Play"
            iconPosition="left"
            className="cta-primary"
          >
            Generate Batch
          </Button>
        </div>
      </div>
      {/* Generated Codes List */}
      {generatedCodes?.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-glass-border">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-medium text-foreground">Generated QR Codes</h4>
            <span className="text-sm text-accent">{generatedCodes?.length} codes</span>
          </div>
          
          <div className="max-h-64 overflow-y-auto scrollbar-thin space-y-2">
            {generatedCodes?.map((code) => (
              <div
                key={code?.id}
                className="flex items-center justify-between p-3 bg-surface/50 rounded-lg border border-glass-border hover:border-accent/30 transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Icon name="QrCode" size={16} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground truncate max-w-48">
                      {code?.data}
                    </p>
                    <p className="text-xs text-text-secondary">
                      Generated at {code?.timestamp}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Download"
                    className="text-accent hover:bg-accent/10"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Eye"
                    className="text-text-secondary hover:text-accent"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Tips */}
      <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-2">
          <Icon name="Lightbulb" size={16} className="text-accent mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-accent">Batch Generation Tips</p>
            <ul className="text-xs text-text-secondary space-y-1">
              <li>• Each line will create a separate QR code</li>
              <li>• Empty lines will be ignored automatically</li>
              <li>• All codes use the same customization settings</li>
              <li>• Download as ZIP for easy distribution</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BatchGenerator;