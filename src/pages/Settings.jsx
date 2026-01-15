import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Globe, 
  Shield, 
  Database, 
  Mail, 
  Users, 
  Bell,
  Key,
  Server,
  Eye,
  EyeOff,
  Upload,
  Download,
  Trash2
} from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  
  const [settings, setSettings] = useState({
    general: {
      siteName: 'Cherry CMS',
      siteDescription: 'Modern Content Management System',
      siteUrl: 'http://localhost:3000',
      timezone: 'UTC',
      dateFormat: 'MM/DD/YYYY',
      timeFormat: '12h'
    },
    security: {
      requireEmailVerification: true,
      allowRegistration: true,
      sessionTimeout: 24,
      maxLoginAttempts: 5,
      enable2FA: false
    },
    email: {
      smtpHost: '',
      smtpPort: 587,
      smtpUsername: '',
      smtpPassword: '',
      fromEmail: 'noreply@cherrycms.com',
      fromName: 'Cherry CMS'
    },
    api: {
      apiKey: 'sk_live_1234567890abcdef',
      enableCORS: true,
      rateLimit: 100,
      enableGraphQL: false
    },
    storage: {
      maxFileSize: 10, // MB
      allowedTypes: 'image/*,video/*,audio/*,application/pdf',
      enableCDN: false,
      storagePath: './uploads'
    }
  });

  useEffect(() => {
    // Load settings from localStorage or API
    const savedSettings = localStorage.getItem('cherry_cms_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleSave = async (tab) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      localStorage.setItem('cherry_cms_settings', JSON.stringify(settings));
      toast.success(`${tab} settings saved successfully`);
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'cherry_cms_settings.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedSettings = JSON.parse(e.target.result);
        setSettings(importedSettings);
        toast.success('Settings imported successfully');
      } catch (error) {
        toast.error('Invalid settings file');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      setSettings({
        general: {
          siteName: 'Cherry CMS',
          siteDescription: 'Modern Content Management System',
          siteUrl: 'http://localhost:3000',
          timezone: 'UTC',
          dateFormat: 'MM/DD/YYYY',
          timeFormat: '12h'
        },
        security: {
          requireEmailVerification: true,
          allowRegistration: true,
          sessionTimeout: 24,
          maxLoginAttempts: 5,
          enable2FA: false
        },
        email: {
          smtpHost: '',
          smtpPort: 587,
          smtpUsername: '',
          smtpPassword: '',
          fromEmail: 'noreply@cherrycms.com',
          fromName: 'Cherry CMS'
        },
        api: {
          apiKey: 'sk_live_1234567890abcdef',
          enableCORS: true,
          rateLimit: 100,
          enableGraphQL: false
        },
        storage: {
          maxFileSize: 10,
          allowedTypes: 'image/*,video/*,audio/*,application/pdf',
          enableCDN: false,
          storagePath: './uploads'
        }
      });
      toast.success('Settings reset to default');
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'api', label: 'API', icon: Key },
    { id: 'storage', label: 'Storage', icon: Database },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'server', label: 'Server', icon: Server }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Site Name
                </label>
                <input
                  type="text"
                  value={settings.general.siteName}
                  onChange={(e) => setSettings({
                    ...settings,
                    general: { ...settings.general, siteName: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Site URL
                </label>
                <input
                  type="url"
                  value={settings.general.siteUrl}
                  onChange={(e) => setSettings({
                    ...settings,
                    general: { ...settings.general, siteUrl: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Description
              </label>
              <textarea
                value={settings.general.siteDescription}
                onChange={(e) => setSettings({
                  ...settings,
                  general: { ...settings.general, siteDescription: e.target.value }
                })}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Timezone
                </label>
                <select
                  value={settings.general.timezone}
                  onChange={(e) => setSettings({
                    ...settings,
                    general: { ...settings.general, timezone: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                >
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">Eastern Time</option>
                  <option value="America/Chicago">Central Time</option>
                  <option value="America/Denver">Mountain Time</option>
                  <option value="America/Los_Angeles">Pacific Time</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Format
                </label>
                <select
                  value={settings.general.dateFormat}
                  onChange={(e) => setSettings({
                    ...settings,
                    general: { ...settings.general, dateFormat: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time Format
                </label>
                <select
                  value={settings.general.timeFormat}
                  onChange={(e) => setSettings({
                    ...settings,
                    general: { ...settings.general, timeFormat: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                >
                  <option value="12h">12-hour</option>
                  <option value="24h">24-hour</option>
                </select>
              </div>
            </div>
          </div>
        );
      
      case 'security':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <span className="block text-sm font-medium text-gray-700">Require Email Verification</span>
                  <span className="text-sm text-gray-500">Users must verify their email address</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.security.requireEmailVerification}
                  onChange={(e) => setSettings({
                    ...settings,
                    security: { ...settings.security, requireEmailVerification: e.target.checked }
                  })}
                  className="rounded text-cherry-600 focus:ring-cherry-500"
                />
              </label>
              
              <label className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <span className="block text-sm font-medium text-gray-700">Allow User Registration</span>
                  <span className="text-sm text-gray-500">Allow new users to register</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.security.allowRegistration}
                  onChange={(e) => setSettings({
                    ...settings,
                    security: { ...settings.security, allowRegistration: e.target.checked }
                  })}
                  className="rounded text-cherry-600 focus:ring-cherry-500"
                />
              </label>
              
              <label className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <span className="block text-sm font-medium text-gray-700">Enable Two-Factor Authentication</span>
                  <span className="text-sm text-gray-500">Add an extra layer of security</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.security.enable2FA}
                  onChange={(e) => setSettings({
                    ...settings,
                    security: { ...settings.security, enable2FA: e.target.checked }
                  })}
                  className="rounded text-cherry-600 focus:ring-cherry-500"
                />
              </label>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Timeout (hours)
                </label>
                <input
                  type="number"
                  min="1"
                  max="168"
                  value={settings.security.sessionTimeout}
                  onChange={(e) => setSettings({
                    ...settings,
                    security: { ...settings.security, sessionTimeout: parseInt(e.target.value) }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Login Attempts
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={settings.security.maxLoginAttempts}
                  onChange={(e) => setSettings({
                    ...settings,
                    security: { ...settings.security, maxLoginAttempts: parseInt(e.target.value) }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                />
              </div>
            </div>
          </div>
        );
      
      case 'api':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                API Key
              </label>
              <div className="relative">
                <input
                  type={showApiKey ? 'text' : 'password'}
                  value={settings.api.apiKey}
                  onChange={(e) => setSettings({
                    ...settings,
                    api: { ...settings.api, apiKey: e.target.value }
                  })}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Use this key to authenticate API requests
              </p>
            </div>
            
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <span className="block text-sm font-medium text-gray-700">Enable CORS</span>
                  <span className="text-sm text-gray-500">Allow cross-origin requests</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.api.enableCORS}
                  onChange={(e) => setSettings({
                    ...settings,
                    api: { ...settings.api, enableCORS: e.target.checked }
                  })}
                  className="rounded text-cherry-600 focus:ring-cherry-500"
                />
              </label>
              
              <label className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <span className="block text-sm font-medium text-gray-700">Enable GraphQL</span>
                  <span className="text-sm text-gray-500">Enable GraphQL API endpoint</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.api.enableGraphQL}
                  onChange={(e) => setSettings({
                    ...settings,
                    api: { ...settings.api, enableGraphQL: e.target.checked }
                  })}
                  className="rounded text-cherry-600 focus:ring-cherry-500"
                />
              </label>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rate Limit (requests per hour)
              </label>
              <input
                type="number"
                min="10"
                max="10000"
                value={settings.api.rateLimit}
                onChange={(e) => setSettings({
                  ...settings,
                  api: { ...settings.api, rateLimit: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
              />
            </div>
          </div>
        );
      
      case 'storage':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max File Size (MB)
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={settings.storage.maxFileSize}
                onChange={(e) => setSettings({
                  ...settings,
                  storage: { ...settings.storage, maxFileSize: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Allowed File Types
              </label>
              <textarea
                value={settings.storage.allowedTypes}
                onChange={(e) => setSettings({
                  ...settings,
                  storage: { ...settings.storage, allowedTypes: e.target.value }
                })}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500 font-mono text-sm"
                placeholder="image/*,video/*,application/pdf"
              />
              <p className="mt-1 text-sm text-gray-500">
                Comma-separated list of MIME types or extensions
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Storage Path
              </label>
              <input
                type="text"
                value={settings.storage.storagePath}
                onChange={(e) => setSettings({
                  ...settings,
                  storage: { ...settings.storage, storagePath: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
              />
            </div>
            
            <label className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <span className="block text-sm font-medium text-gray-700">Enable CDN</span>
                <span className="text-sm text-gray-500">Serve files through CDN</span>
              </div>
              <input
                type="checkbox"
                checked={settings.storage.enableCDN}
                onChange={(e) => setSettings({
                  ...settings,
                  storage: { ...settings.storage, enableCDN: e.target.checked }
                })}
                className="rounded text-cherry-600 focus:ring-cherry-500"
              />
            </label>
          </div>
        );
      
      default:
        return (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              {React.createElement(tabs.find(t => t.id === activeTab)?.icon || Globe, { 
                className: "w-12 h-12 mx-auto" 
              })}
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {tabs.find(t => t.id === activeTab)?.label} Settings
            </h3>
            <p className="text-gray-500">
              Configure your {tabs.find(t => t.id === activeTab)?.label?.toLowerCase()} settings here.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600">Manage your Cherry CMS configuration</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          
          <label className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Import</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
          
          <button
            onClick={handleReset}
            className="flex items-center space-x-2 px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset All</span>
          </button>
        </div>
      </div>

      {/* Tabs and Content */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm whitespace-nowrap
                    ${activeTab === tab.id
                      ? 'border-cherry-500 text-cherry-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        
        <div className="p-6">
          {renderContent()}
          
          <div className="mt-8 pt-6 border-t">
            <div className="flex justify-end">
              <button
                onClick={() => handleSave(activeTab)}
                disabled={loading}
                className="flex items-center space-x-2 px-6 py-3 bg-cherry-600 text-white rounded-lg hover:bg-cherry-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>Save {tabs.find(t => t.id === activeTab)?.label} Settings</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* System Info */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">System Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-4 border rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Version</div>
            <div className="font-medium">1.0.0</div>
          </div>
          <div className="p-4 border rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Database</div>
            <div className="font-medium">SQLite</div>
          </div>
          <div className="p-4 border rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Uptime</div>
            <div className="font-medium">24 days</div>
          </div>
          <div className="p-4 border rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Environment</div>
            <div className="font-medium">Development</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;