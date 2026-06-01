import React from 'react';
import { createRoot } from 'react-dom/client';
import ContentApp from './ContentApp';
// import '../styles/tailwind.css';

// Create a container for the React app
const container = document.createElement('div');
container.id = 'explainify-root';
document.body.appendChild(container);

// Mount React app
const root = createRoot(container);
root.render(<ContentApp />);

// Listen for keyboard shortcut
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key === 'E') {
    e.preventDefault();
    window.postMessage({ type: 'TOGGLE_EXPLAINIFY' }, '*');
  }
});