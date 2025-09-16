# Supply Chain GPT

A modern Chrome extension that provides an AI-powered sidebar chat interface for supply chain queries, built with contemporary UI design patterns.

## Features

- **Modern UI**: Clean, professional interface with Material Symbols icons
- **AI Chat**: Powered by n8n webhook integration
- **Quick Prompts**: Pre-built question cards for common supply chain queries
- **Chat History**: Persistent conversation storage with localStorage
- **Responsive Design**: Optimized for sidebar usage

## Installation

1. Clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the project folder
5. The extension will appear in your extensions list

## Usage

1. Click the extension icon in Chrome toolbar
2. Open the side panel from the extension menu
3. Use quick prompt cards or type custom questions
4. Access chat history via the history button in the header

## Configuration

Update the webhook URL in `sidebar.js` and `manifest.json` to point to your n8n instance:

```javascript
const response = await fetch(
  "https://your-n8n-server.com/webhook/your-webhook-id",
  // ...
);
```

## Files

- `manifest.json` - Chrome extension manifest
- `sidebar.html` - Main UI structure
- `sidebar.css` - Styling with modern design
- `sidebar.js` - Functionality and API integration
- `icons/` - Extension icons

## Development

The extension uses:
- Vanilla JavaScript
- Google Material Symbols for icons
- Local storage for chat persistence
- Modern CSS with flexbox and CSS Grid

## License

MIT License
