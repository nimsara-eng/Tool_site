import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const QRInput = ({ onDataChange, onGenerate, isGenerating }) => {
  const [activeTab, setActiveTab] = useState('text');
  const [inputData, setInputData] = useState({
    text: '',
    url: '',
    email: '',
    phone: '',
    sms: '',
    wifi: { ssid: '', password: '', security: 'WPA' },
    vcard: { name: '', phone: '', email: '', organization: '' }
  });

  const tabs = [
    { id: 'text', label: 'Text', icon: 'Type' },
    { id: 'url', label: 'URL', icon: 'Link' },
    { id: 'email', label: 'Email', icon: 'Mail' },
    { id: 'phone', label: 'Phone', icon: 'Phone' },
    { id: 'sms', label: 'SMS', icon: 'MessageSquare' },
    { id: 'wifi', label: 'WiFi', icon: 'Wifi' },
    { id: 'vcard', label: 'vCard', icon: 'User' }
  ];

  const handleInputChange = (field, value) => {
    const newData = { ...inputData };
    if (typeof newData?.[activeTab] === 'object') {
      newData[activeTab][field] = value;
    } else {
      newData[activeTab] = value;
    }
    setInputData(newData);
    
    // Generate QR data based on type
    let qrData = '';
    switch (activeTab) {
      case 'text':
        qrData = value;
        break;
      case 'url':
        qrData = value?.startsWith('http') ? value : `https://${value}`;
        break;
      case 'email':
        qrData = `mailto:${value}`;
        break;
      case 'phone':
        qrData = `tel:${value}`;
        break;
      case 'sms':
        qrData = `sms:${value}`;
        break;
      case 'wifi':
        qrData = `WIFI:T:${newData?.wifi?.security};S:${newData?.wifi?.ssid};P:${newData?.wifi?.password};;`;
        break;
      case 'vcard':
        qrData = `BEGIN:VCARD\nVERSION:3.0\nFN:${newData?.vcard?.name}\nTEL:${newData?.vcard?.phone}\nEMAIL:${newData?.vcard?.email}\nORG:${newData?.vcard?.organization}\nEND:VCARD`;
        break;
      default:
        qrData = value;
    }
    
    onDataChange(qrData);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'text':
        return (
          <div className="space-y-4">
            <Input
              label="Text Content"
              type="text"
              placeholder="Enter any text to encode"
              value={inputData?.text}
              onChange={(e) => handleInputChange('text', e?.target?.value)}
              description="Plain text, numbers, or special characters"
            />
          </div>
        );

      case 'url':
        return (
          <div className="space-y-4">
            <Input
              label="Website URL"
              type="url"
              placeholder="example.com or https://example.com"
              value={inputData?.url}
              onChange={(e) => handleInputChange('url', e?.target?.value)}
              description="Website URL (https:// will be added automatically)"
            />
          </div>
        );

      case 'email':
        return (
          <div className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="contact@example.com"
              value={inputData?.email}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              description="Creates a mailto link when scanned"
            />
          </div>
        );

      case 'phone':
        return (
          <div className="space-y-4">
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1234567890"
              value={inputData?.phone}
              onChange={(e) => handleInputChange('phone', e?.target?.value)}
              description="Include country code for international numbers"
            />
          </div>
        );

      case 'sms':
        return (
          <div className="space-y-4">
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1234567890"
              value={inputData?.sms}
              onChange={(e) => handleInputChange('sms', e?.target?.value)}
              description="Creates an SMS link when scanned"
            />
          </div>
        );

      case 'wifi':
        return (
          <div className="space-y-4">
            <Input
              label="Network Name (SSID)"
              type="text"
              placeholder="MyWiFiNetwork"
              value={inputData?.wifi?.ssid}
              onChange={(e) => handleInputChange('ssid', e?.target?.value)}
            />
            <Input
              label="Password"
              type="password"
              placeholder="WiFi password"
              value={inputData?.wifi?.password}
              onChange={(e) => handleInputChange('password', e?.target?.value)}
            />
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Security Type</label>
              <select 
                className="w-full bg-surface border border-glass-border rounded-lg px-3 py-2 text-foreground"
                value={inputData?.wifi?.security}
                onChange={(e) => handleInputChange('security', e?.target?.value)}
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Open Network</option>
              </select>
            </div>
          </div>
        );

      case 'vcard':
        return (
          <div className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              value={inputData?.vcard?.name}
              onChange={(e) => handleInputChange('name', e?.target?.value)}
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+1234567890"
              value={inputData?.vcard?.phone}
              onChange={(e) => handleInputChange('phone', e?.target?.value)}
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="john@example.com"
              value={inputData?.vcard?.email}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
            />
            <Input
              label="Organization"
              type="text"
              placeholder="Company Name"
              value={inputData?.vcard?.organization}
              onChange={(e) => handleInputChange('organization', e?.target?.value)}
            />
          </div>
        );

      default:
        return null;
    }
  };

  const getCurrentData = () => {
    switch (activeTab) {
      case 'wifi':
        return inputData?.wifi?.ssid && inputData?.wifi?.password;
      case 'vcard':
        return inputData?.vcard?.name || inputData?.vcard?.phone || inputData?.vcard?.email;
      default:
        return inputData?.[activeTab];
    }
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div className="flex items-center space-x-2">
        <Icon name="Edit3" size={20} className="text-accent" />
        <h3 className="text-xl font-semibold text-foreground">QR Code Data</h3>
      </div>
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
              activeTab === tab?.id
                ? 'bg-accent/10 text-accent border border-accent/30 neon-glow' :'text-text-secondary hover:text-accent hover:bg-surface/50 border border-glass-border'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="text-sm font-medium">{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="min-h-32">
        {renderTabContent()}
      </div>
      {/* Generate Button */}
      <div className="flex items-center justify-between pt-4 border-t border-glass-border">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Info" size={16} />
          <span>
            {getCurrentData() ? 'Ready to generate' : 'Enter data above'}
          </span>
        </div>
        
        <Button
          variant="default"
          onClick={onGenerate}
          disabled={!getCurrentData() || isGenerating}
          loading={isGenerating}
          iconName="QrCode"
          iconPosition="left"
          className="cta-primary"
        >
          Generate QR Code
        </Button>
      </div>
      {/* Quick Examples */}
      <div className="bg-surface/50 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Zap" size={16} className="text-accent" />
          <span className="text-sm font-medium text-foreground">Quick Examples</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <button
            onClick={() => {
              setActiveTab('url');
              handleInputChange('url', 'https://freetoolshub.com');
            }}
            className="text-left p-2 rounded border border-glass-border hover:border-accent/50 transition-colors"
          >
            <div className="text-accent">Website URL</div>
            <div className="text-text-secondary">freetoolshub.com</div>
          </button>
          <button
            onClick={() => {
              setActiveTab('text');
              handleInputChange('text', 'Hello, World! 🌟');
            }}
            className="text-left p-2 rounded border border-glass-border hover:border-accent/50 transition-colors"
          >
            <div className="text-accent">Text Message</div>
            <div className="text-text-secondary">Hello, World! 🌟</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRInput;