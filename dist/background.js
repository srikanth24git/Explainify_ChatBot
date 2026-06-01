/******/ (() => { // webpackBootstrap
/*!**************************************!*\
  !*** ./src/background/background.js ***!
  \**************************************/
// background.js - Handles extension lifecycle and API calls

chrome.runtime.onInstalled.addListener(() => {
  console.log('Explainify installed!');

  // Set default settings
  chrome.storage.sync.set({
    autoActivate: false,
    darkMode: false,
    apiKey: ''
  });
});

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getAIResponse') {
    getAIResponse(request.prompt, request.context).then(response => sendResponse({
      success: true,
      data: response
    })).catch(error => sendResponse({
      success: false,
      error: error.message
    }));
    return true; // Keep channel open for async response
  }
});

// Call AI API (replace with your actual API)
async function getAIResponse(prompt, context) {
  // Example using Anthropic Claude API
  const apiKey = await getApiKey();
  if (!apiKey) {
    return "Please set your API key in the extension settings.";
  }
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
        'x-api-key': apiKey
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1024,
        messages: [{
          role: 'user',
          content: `Context: Page titled "${context.title}". ${context.description}
          
Question: ${prompt}`
        }]
      })
    });
    const data = await response.json();
    return data.content[0].text;
  } catch (error) {
    console.error('API Error:', error);
    return "Sorry, I encountered an error. Please try again.";
  }
}
async function getApiKey() {
  return new Promise(resolve => {
    chrome.storage.sync.get(['apiKey'], result => {
      resolve(result.apiKey || '');
    });
  });
}
/******/ })()
;
//# sourceMappingURL=background.js.map