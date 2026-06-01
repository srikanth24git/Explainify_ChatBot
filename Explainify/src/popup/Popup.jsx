import React, { useState, useEffect } from 'react';
import { Sparkles, Settings, Zap } from 'lucide-react';

const Popup = () => {
  const [settings, setSettings] = useState({
    autoActivate: false,
    darkMode: false,
  });

  useEffect(() => {
    chrome.storage.sync.get(['autoActivate', 'darkMode'], (data) => {
      setSettings({
        autoActivate: data.autoActivate || false,
        darkMode: data.darkMode || false,
      });
    });
  }, []);

  const handleToggle = (key) => {
    const newValue = !settings[key];
    setSettings(prev => ({ ...prev, [key]: newValue }));
    chrome.storage.sync.set({ [key]: newValue });
  };

  const activateChat = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'toggleChat' });
      window.close();
    });
  };

  return (
    <div className="w-80 bg-gradient-to-br from-purple-50 to-blue-50 p-6">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Explainify
          </h1>
        </div>
        <p className="text-sm text-gray-600">Your AI Webpage Assistant</p>
      </div>

      <div className="space-y-3">
        <button
          onClick={activateChat}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5" />
          Activate Chat
        </button>

        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center gap-2 mb-3">
            <Settings className="w-5 h-5 text-gray-600" />
            <h2 className="font-semibold text-gray-700">Settings</h2>
          </div>
          
          <div className="space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-600">Auto-activate</span>
              <input
                type="checkbox"
                checked={settings.autoActivate}
                onChange={() => handleToggle('autoActivate')}
                className="w-10 h-6 bg-gray-300 rounded-full relative cursor-pointer transition-colors checked:bg-purple-600"
              />
            </label>
            
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-gray-600">Dark Mode</span>
              <input
                type="checkbox"
                checked={settings.darkMode}
                onChange={() => handleToggle('darkMode')}
                className="w-10 h-6 bg-gray-300 rounded-full relative cursor-pointer transition-colors checked:bg-purple-600"
              />
            </label>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-3 text-center">
          <p className="text-xs text-gray-600">
            Press <kbd className="px-2 py-1 bg-white rounded shadow-sm font-mono text-purple-600">Ctrl+Shift+E</kbd> to toggle
          </p>
        </div>
      </div>
    </div>
  );
};

export default Popup;