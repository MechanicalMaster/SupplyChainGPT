# AI Chat Companion Chrome Extension

This Chrome extension provides a sidebar chat interface powered by an AI backend via n8n webhook.

## Features

- Sidebar panel chat UI
- Send messages to AI via n8n webhook
- Persistent chat history using Chrome storage
- Clean, modern interface

## Setup

1. **Configure n8n Webhook URL**:
   - Open `sidebar.js`
   - Replace `https://YOUR_N8N_SERVER.com/webhook/ai-chat-companion` with your actual n8n webhook URL
   - Ensure your n8n workflow accepts POST requests with JSON body `{ "message": "user input" }` and returns `{ "reply": "AI response" }`

2. **Load the Extension in Chrome**:
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (top right)
   - Click "Load unpacked"
   - Select the folder containing this extension (the one with `manifest.json`)
   - The extension should now appear in your toolbar

3. **Add Icons**:
   - Replace the placeholder files in `/icons/` with actual PNG icons:
     - `icon16.png` (16x16)
     - `icon48.png` (48x48)
     - `icon128.png` (128x128)

## Usage

- Click the extension icon in the Chrome toolbar to open the sidebar
- Type your message and press Enter or click Send
- Chat history is saved automatically
- Click Clear Chat to reset the conversation

## Requirements

- Chrome v114+
- Publicly accessible n8n webhook endpoint

## Troubleshooting

- Ensure the n8n URL is correct and accessible
- Check Chrome console for errors (F12 > Console)
- Verify CORS settings on your n8n server allow requests from Chrome extensions
