# Explainify - Chatbot Chrome Extension

AI-powered Chrome extension that explains, summarizes, and answers questions about webpage content.

## Project Summary

Explainify is a lightweight Chrome extension chatbot overlay that provides instant contextual explanations for any web content. Select text, ask questions, and get AI-powered responses without leaving the page.

## Goals & Metrics

| Goal | Metric |
|------|--------|
| Fast contextual explanations | Response time < 3 seconds |
| High user satisfaction | Helpfulness rating ≥ 4/5 |

## Target Users

- **Students** - Quick explanations while researching
- **Developers** - Technical documentation clarification
- **Casual Readers** - Simplify complex articles
- **Accessibility Users** - Enhanced content comprehension

## Key Features (MVP)

| Feature | Description |
|---------|-------------|
| Page Context Extraction | Automatically extract and analyze page content |
| In-Page Chatbot UI | Floating panel overlay for seamless interaction |
| Popup UI | Quick access via extension popup |
| Selection Explanation | Explain highlighted text instantly |
| Summarization | Generate page/section summaries |
| Conversation History | Store and review past interactions |
| Settings Panel | Customize behavior and appearance |
| Privacy Controls | User control over data handling |
| Feedback System | Rate responses for improvement |

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Chrome Extension                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │   Popup     │  │   Options   │  │  Background │     │
│  │   (React)   │  │   Page      │  │   Worker    │     │
│  └─────────────┘  └─────────────┘  └──────┬──────┘     │
│                                           │             │
│  ┌────────────────────────────────────────┴──────┐     │
│  │              Content Script                    │     │
│  │  ┌─────────────────────────────────────────┐ │     │
│  │  │         Chatbot Panel (React)           │ │     │
│  │  └─────────────────────────────────────────┘ │     │
│  └───────────────────────────────────────────────┘     │
│                                                         │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
              ┌─────────────────────────┐
              │   AI Provider API       │
              │   (OpenAI / Custom)     │
              └─────────────────────────┘
```

### Components

| Component | Purpose |
|-----------|---------|
| `content_script.js` | Injects chatbot UI, handles text selection |
| `background.js` | Service worker for API calls, message routing |
| `popup.html/js` | Extension popup interface |
| `options.html/js` | Settings configuration page |
| `Local Storage` | Conversation history, settings persistence |

## Data Flow

```
User Selection → Content Script → Background Worker → AI API → Response → UI Update
```

1. User selects text or types question
2. Content script captures context and sends to background
3. Background worker calls AI provider
4. Response returned and displayed in chatbot panel

## Permissions

| Permission | Purpose |
|------------|---------|
| `storage` | Save settings and conversation history |
| `contextMenus` | Right-click menu integration |
| `activeTab` | Access current tab content |
| `scripting` | Inject content scripts |
| `host_permissions` | API endpoint access (OpenAI) |

## Privacy & Security

- **Opt-in Data Sharing**: Users explicitly consent before sending data to servers
- **Local-Only Mode**: Option to process everything locally
- **No Tracking**: No analytics or user tracking
- **Secure Storage**: API keys stored securely in Chrome storage
- **Data Retention**: Configurable history retention period

## Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| Response Speed | < 3 seconds |
| Memory Usage | < 50MB |
| Bundle Size | < 1MB |
| Browser Support | Chrome 88+ |
| Offline Mode | Graceful degradation |

## Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | React 18, TailwindCSS |
| Build | Webpack 5, Babel |
| Icons | Lucide React |
| API | OpenAI GPT-4o-mini |
| Storage | Chrome Storage API |

## Project Structure

```
explainify/
├── public/
│   ├── icons/              # Extension icons
│   ├── manifest.json       # Chrome extension manifest
│   ├── popup.html          # Popup HTML
│   └── options.html        # Options page HTML
├── src/
│   ├── background/         # Service worker
│   │   └── background.js
│   ├── content/            # Content scripts
│   │   └── contentScript.js
│   ├── popup/              # Popup React app
│   │   └── Popup.jsx
│   ├── components/         # Shared React components
│   │   ├── ChatPanel.jsx
│   │   ├── MessageList.jsx
│   │   └── InputArea.jsx
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   │   ├── api.js
│   │   ├── storage.js
│   │   └── contextExtractor.js
│   └── styles/             # Stylesheets
│       └── tailwind.css
├── package.json
├── webpack.config.js
└── tailwind.config.js
```

## Development Roadmap

### Week 1: Architecture & Setup
- [x] Project scaffolding
- [ ] Manifest configuration
- [ ] Webpack build pipeline
- [ ] Component structure

### Week 2: UI Development
- [ ] Chatbot panel component
- [ ] Popup interface
- [ ] Options page
- [ ] Theme support (light/dark)

### Week 3: API Integration
- [ ] OpenAI integration
- [ ] Message handling
- [ ] Context extraction
- [ ] Response streaming

### Week 4: Privacy & Storage
- [ ] Settings persistence
- [ ] Conversation history
- [ ] Privacy controls
- [ ] Data export/import

### Week 5: QA & Polish
- [ ] Unit testing
- [ ] E2E testing
- [ ] Performance optimization
- [ ] Documentation

## Configuration Schemas

### Extension Settings

```json
{
  "version": 1,
  "settings": {
    "ui": {
      "theme": "dark",
      "showOnPageLoad": false,
      "panelPosition": "bottom-right"
    },
    "privacy": {
      "sendPageToServer": false,
      "autoSendOnSummarize": false,
      "storeHistory": true,
      "historyRetentionDays": 30
    },
    "api": {
      "provider": "openai",
      "defaultModel": "gpt-4o-mini",
      "maxTokens": 512
    },
    "behavior": {
      "autoExtractArticle": true,
      "useReadability": true,
      "contextWindowSize": 2048
    }
  }
}
```

### Message Format

```json
{
  "id": "msg_001",
  "conversationId": "conv_001",
  "timestamp": "2025-12-11T08:30:00Z",
  "role": "user",
  "content": {
    "type": "text",
    "text": "Explain this paragraph",
    "selectedText": "Selected content...",
    "pageUrl": "https://example.com",
    "pageTitle": "Page Title"
  },
  "response": {
    "role": "assistant",
    "text": "Explanation...",
    "model": "gpt-4o-mini",
    "latencyMs": 420
  }
}
```

### Intent Definitions

```json
[
  {
    "id": "intent_explain",
    "label": "Explain",
    "promptTemplate": "Explain: {{selectedText}}"
  },
  {
    "id": "intent_summarize",
    "label": "Summarize",
    "promptTemplate": "Summarize page {{pageUrl}}"
  },
  {
    "id": "intent_translate",
    "label": "Translate",
    "promptTemplate": "Translate {{selectedText}} to {{targetLanguage}}"
  }
]
```

## Acceptance Criteria

- [ ] Chat functionality works with selected text
- [ ] Page summarization generates accurate summaries
- [ ] Settings persist across sessions
- [ ] Privacy mode prevents data transmission
- [ ] History is searchable and exportable
- [ ] Feedback can be submitted for responses
- [ ] Extension loads in < 500ms
- [ ] All UI elements are accessible

## Testing Strategy

### Unit Tests
- Component rendering
- Utility functions
- Message formatting
- Storage operations

### E2E Tests
- Full conversation flow
- Settings modification
- History management
- Context menu actions

## Scripts

```bash
# Development build with watch
npm run dev

# Production build
npm run build

# Build Tailwind CSS
npm run tailwind
```

## Installation (Development)

1. Clone repository
2. Run `npm install`
3. Run `npm run dev`
4. Open Chrome → Extensions → Enable Developer Mode
5. Click "Load unpacked" → Select `dist` folder

## License

MIT
