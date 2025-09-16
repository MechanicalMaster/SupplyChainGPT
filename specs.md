Absolutely — here’s a **clean, developer-ready specification document** you can hand off to a developer or engineering team to start building your **Chrome Extension AI Chat Companion with Sidebar UI + n8n Backend**.

---

# 📄 PROJECT SPEC: Chrome Extension — AI Chat Companion (Sidebar UI)

> **Goal**: Build a Chrome extension that opens a sidebar panel when clicked. Users can chat with an AI. Messages are sent to an n8n webhook, processed by AI (e.g., OpenAI), and responses are displayed in the sidebar.

---

## 🧩 1. TECHNICAL STACK

- **Frontend**: Chrome Extension (Manifest V3)
- **UI**: Sidebar Panel (not popup)
- **Backend**: n8n workflow (hosted on your server/cloud)
- **Communication**: HTTP POST from extension → n8n Webhook → AI → JSON response → extension
- **AI Provider**: Configurable via n8n (e.g., OpenAI, Ollama, etc.) — frontend doesn’t care.

---

## 🖼️ 2. UI/UX REQUIREMENTS

### ▶ Sidebar Panel (`sidebar.html`)

- Opens when user clicks extension icon in Chrome toolbar.
- Fixed width: `400px`, height: 100% of viewport.
- Clean, modern chat UI:
  - Scrollable message area (takes 85% of height).
    - User messages: right-aligned, blue bubble.
    - AI messages: left-aligned, gray/green bubble.
  - Input area (bottom 15%):
    - Text input field (expands on Enter, submits on Ctrl+Enter or Send button).
    - “Send” button (right of input).
    - Optional: “Clear Chat” button.
- Optional enhancements (Phase 2):
  - “AI is typing...” indicator.
  - Timestamps.
  - Dark/light mode toggle.

### ▶ Behavior

- On load: restore chat history from `chrome.storage.local`.
- On send:
  - Display user message immediately.
  - POST to n8n endpoint.
  - Show loading indicator.
  - On response: display AI message, save to storage.
- Error handling:
  - Show toast or inline error if request fails.
  - Retry button optional.

---

## ⚙️ 3. CHROME EXTENSION MANIFEST (`manifest.json`)

```json
{
  "manifest_version": 3,
  "name": "AI Chat Companion",
  "version": "1.0",
  "description": "Sidebar AI chat powered by n8n",
  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  "action": {},
  "side_panel": {
    "default_path": "sidebar.html"
  },
  "permissions": [
    "sidePanel",
    "storage"
  ],
  "host_permissions": [
    "https://YOUR_N8N_SERVER.com/*"
  ]
}
```

> 🔧 Replace `https://YOUR_N8N_SERVER.com` with actual public n8n URL (e.g., via ngrok, Cloudflare Tunnel, or hosted domain).

---

## 🌐 4. BACKEND INTEGRATION (n8n)

### ▶ Webhook Endpoint

- URL: `https://YOUR_N8N_SERVER.com/webhook/ai-chat-companion`
- Method: `POST`
- Request Body (JSON):
  ```json
  { "message": "User's input text" }
  ```
- Expected Response (JSON):
  ```json
  { "reply": "AI generated response text" }
  ```
- Timeout: Handle up to 30s (for slow LLMs).
- CORS: Must allow requests from Chrome extension (no credentials needed).

### ▶ n8n Workflow (Developer Note)

- Webhook node → AI node (OpenAI, etc.) → Return response node.
- No auth required initially (add API key header later if needed).
- Log executions for debugging.

---

## 💾 5. DATA PERSISTENCE

- Use `chrome.storage.local` to save:
  - `chatHistory`: Array of `{ sender: "user|ai", text: "message", timestamp: Date }`
- On sidebar open: load and render history.
- On new message: append to history and save.
- Optional: Clear history button → clears storage and UI.

---

## 🧪 6. TESTING & DELIVERY

### ▶ Test Environment

- Chrome v114+ (required for Side Panel).
- n8n endpoint must be publicly accessible (use ngrok for local dev).
- Test on multiple sites (sidebar should work everywhere).

### ▶ Deliverables

1. Extension folder with:
   - `manifest.json`
   - `sidebar.html`
   - `sidebar.js`
   - `sidebar.css` (optional but recommended)
   - `/icons` folder (16, 48, 128px PNGs)
2. README with:
   - How to load in Chrome (Developer Mode).
   - How to configure n8n URL in `sidebar.js`.
   - Screenshot of expected UI.
3. Optional: `.zip` of extension for easy loading.

---

## 🚀 7. FUTURE ROADMAP (NOT MVP)

- Auto-open sidebar on specific domains.
- Voice input (SpeechRecognition API).
- Conversation context (send last 3 messages to AI).
- Multiple AI backends (dropdown in UI → passed to n8n).
- Sync history across devices (Firebase or custom backend).

---

## ✅ ACCEPTANCE CRITERIA

- [ ] Extension installs and loads without errors.
- [ ] Clicking icon opens sidebar panel (not popup).
- [ ] User can type and send message.
- [ ] Message is sent to n8n webhook (visible in n8n execution log).
- [ ] AI reply appears in sidebar.
- [ ] Chat history persists after closing/reopening sidebar.
- [ ] Works on https://google.com, https://github.com, etc.

---

## 📞 CONTACT / CONFIG

- n8n Webhook URL: `[TO BE PROVIDED BY CLIENT]`
- AI Model/System: Handled in n8n — frontend is agnostic.
- Branding/Icons: Client to provide or use placeholders.

