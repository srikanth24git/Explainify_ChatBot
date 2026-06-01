import './content.css';

(function() {
  let chatWidget = null;
  let isOpen = false;

  function createChatWidget() {
    if (chatWidget) return;

    chatWidget = document.createElement('div');
    chatWidget.id = 'explainify-widget';
    chatWidget.innerHTML = `
      <div id="explainify-toggle" title="Ask Explainify">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
      <div id="explainify-chat" class="hidden">
        <div id="explainify-header">
          <span>Explainify</span>
          <button id="explainify-close">&times;</button>
        </div>
        <div id="explainify-messages"></div>
        <div id="explainify-input-area">
          <input type="text" id="explainify-input" placeholder="Ask about this page..." />
          <button id="explainify-send">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(chatWidget);
    attachEventListeners();
    addWelcomeMessage();
  }

  function attachEventListeners() {
    const toggle = document.getElementById('explainify-toggle');
    const chat = document.getElementById('explainify-chat');
    const closeBtn = document.getElementById('explainify-close');
    const input = document.getElementById('explainify-input');
    const sendBtn = document.getElementById('explainify-send');

    toggle.addEventListener('click', () => {
      isOpen = !isOpen;
      chat.classList.toggle('hidden', !isOpen);
      toggle.classList.toggle('hidden', isOpen);
      if (isOpen) input.focus();
    });

    closeBtn.addEventListener('click', () => {
      isOpen = false;
      chat.classList.add('hidden');
      toggle.classList.remove('hidden');
    });

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

  function addWelcomeMessage() {
    const messages = document.getElementById('explainify-messages');
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'explainify-message bot';
    welcomeDiv.textContent = "Hi! I'm Explainify. Ask me anything about this page!";
    messages.appendChild(welcomeDiv);
  }

  function addMessage(text, isUser) {
    const messages = document.getElementById('explainify-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `explainify-message ${isUser ? 'user' : 'bot'}`;
    msgDiv.textContent = text;
    messages.appendChild(msgDiv);
    messages.scrollTop = messages.scrollHeight;
  }

  async function sendMessage() {
    const input = document.getElementById('explainify-input');
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, true);
    input.value = '';

    addMessage('Thinking...', false);

    const pageContext = {
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content || '',
      url: window.location.href
    };

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'getAIResponse',
        prompt: text,
        context: pageContext
      });

      const messages = document.getElementById('explainify-messages');
      messages.removeChild(messages.lastChild);

      if (response.success) {
        addMessage(response.data, false);
      } else {
        addMessage('Error: ' + response.error, false);
      }
    } catch (error) {
      const messages = document.getElementById('explainify-messages');
      messages.removeChild(messages.lastChild);
      addMessage('Error connecting to extension. Please reload the page.', false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createChatWidget);
  } else {
    createChatWidget();
  }
})();
