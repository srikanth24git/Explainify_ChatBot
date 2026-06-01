import React, { useState, useEffect } from 'react';
import ChatBot from '../components/ChatBot';

const ContentApp = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Listen for messages from popup
    chrome.runtime.onMessage.addListener((request) => {
      if (request.action === 'toggleChat') {
        setIsVisible(prev => !prev);
      }
    });

    // Listen for keyboard shortcut
    const handleMessage = (event) => {
      if (event.data.type === 'TOGGLE_EXPLAINIFY') {
        setIsVisible(prev => !prev);
      }
    };
    window.addEventListener('message', handleMessage);

    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return <ChatBot isVisible={isVisible} onClose={() => setIsVisible(false)} />;
};

export default ContentApp;