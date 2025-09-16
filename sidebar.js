document.addEventListener("DOMContentLoaded", () => {
  const sendButton = document.getElementById("send-btn");
  const newConversationBtn = document.getElementById("new-conversation-btn");
  const historyBtn = document.getElementById("history-btn");
  const closeHistoryButton = document.getElementById("close-history");
  const userInput = document.getElementById("message-input");
  const messagesDiv = document.getElementById("messages");
  const historyPanel = document.getElementById("history-panel");
  const historyList = document.getElementById("history-list");
  const promptCards = document.querySelectorAll(".prompt-card");

  let chatHistory = JSON.parse(localStorage.getItem("chatHistory")) || [];

  loadCurrentChat(); // Load any saved current chat on startup
  updateSendButton(); // Initial state
  updateEmptyState(); // Check for empty state

  // Prompt cards
  promptCards.forEach(card => {
    card.addEventListener("click", () => {
      const title = card.querySelector(".card-title").innerText;
      userInput.value = title;
      userInput.focus();
      updateSendButton();
    });
  });

  // Update send button state
  function updateSendButton() {
    if (userInput.value.trim()) {
      sendButton.classList.add("active");
    } else {
      sendButton.classList.remove("active");
    }
  }

  userInput.addEventListener("input", updateSendButton);

  // Send message on Enter
  userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (userInput.value.trim()) {
        sendButton.click();
      }
    }
  });

  // New conversation
  newConversationBtn.addEventListener("click", () => {
    if (messagesDiv.children.length > 0) {
      saveChatToHistory();
    }
    messagesDiv.innerHTML = "";
    userInput.value = "";
    localStorage.removeItem("currentChat");
    updateSendButton();
    updateEmptyState();
  });

  // History button
  historyBtn.addEventListener("click", () => {
    loadHistory();
    historyPanel.classList.remove("hidden");
  });

  // Close history
  closeHistoryButton.addEventListener("click", () => {
    historyPanel.classList.add("hidden");
  });

  sendButton.addEventListener("click", async () => {
    const message = userInput.value.trim();
    if (!message) return;

    // Disable input and buttons during loading
    userInput.disabled = true;
    sendButton.disabled = true;
    document.querySelectorAll('.action-btn').forEach(btn => btn.disabled = true);

    // Show user message
    appendMessage("user", message);
    userInput.value = "";

    // Add loading indicator
    const loadingDiv = document.createElement("div");
    loadingDiv.className = "message loading";
    loadingDiv.innerText = "Thinking...";
    messagesDiv.appendChild(loadingDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    try {
      const response = await fetch(
        "https://ronaktest1.app.n8n.cloud/webhook/b1e3230c-358b-4909-8c59-bb52310c8415",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message }),
        }
      );

      const status = response.status;
      const contentType = response.headers.get("content-type") || "";

      let parsed;
      let responseText = "";

      try {
        responseText = await response.text();
        console.log("Raw AI Response:", responseText);

        if (contentType.includes("application/json")) {
          parsed = JSON.parse(responseText);
        } else {
          // try parse anyway
          try {
            parsed = JSON.parse(responseText);
          } catch (err) {
            parsed = responseText;
          }
        }
      } catch (err) {
        console.error("Error reading/parsing response:", err);
        parsed = null;
      }

      console.log("Response status:", status);
      console.log("Response headers:", [...response.headers.entries()]);
      console.log("Parsed response:", parsed);

      // Tolerant extraction
      let reply = "No response from AI";
      if (typeof parsed === "string") {
        reply = parsed;
      } else if (Array.isArray(parsed) && parsed[0]?.output?.answer) {
        reply = parsed[0].output.answer;
      } else if (Array.isArray(parsed) && parsed[0]?.json?.answer) {
        reply = parsed[0].json.answer;
      } else if (parsed?.reply) {
        reply = parsed.reply;
      } else if (parsed?.answer) {
        reply = parsed.answer;
      } else if (parsed?.output?.answer) {
        reply = parsed.output.answer;
      } else if (parsed?.json?.answer) {
        reply = parsed.json.answer;
      }

      appendMessage("ai", reply);
      saveCurrentChat();
    } catch (err) {
      console.error("Error:", err);
      appendMessage("ai", "Error: Could not connect to AI.");
    } finally {
      // Re-enable input and buttons
      userInput.disabled = false;
      sendButton.disabled = false;
      document.querySelectorAll('.action-btn').forEach(btn => btn.disabled = false);
      updateSendButton();

      if (loadingDiv.parentNode) {
        loadingDiv.parentNode.removeChild(loadingDiv);
      }
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
      updateEmptyState();
    }
  });



  function appendMessage(sender, text) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}`;
    messageDiv.innerText = text;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  function saveCurrentChat() {
    const messages = Array.from(messagesDiv.children).map(msg => ({
      sender: msg.className.split(' ')[1],
      text: msg.innerText
    }));
    localStorage.setItem("currentChat", JSON.stringify(messages));
  }

  function saveChatToHistory() {
    const messages = Array.from(messagesDiv.children).map(msg => ({
      sender: msg.className.split(' ')[1],
      text: msg.innerText
    }));
    if (messages.length > 0) {
      const timestamp = new Date().toLocaleString();
      chatHistory.push({ timestamp, messages });
      localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
    }
  }



  function loadCurrentChat() {
    const currentChat = JSON.parse(localStorage.getItem("currentChat")) || [];
    if (currentChat.length > 0) {
      messagesDiv.innerHTML = "";
      currentChat.forEach(msg => {
        appendMessage(msg.sender, msg.text);
      });
    }
  }

  function loadHistory() {
    historyList.innerHTML = "";
    if (chatHistory.length === 0) {
      historyList.innerHTML = "<p>You have no saved conversations. Start a new chat, and it will appear here after you begin a new one.</p>";
      return;
    }
    chatHistory.forEach((chat, index) => {
      const firstUserMessage = chat.messages.find(m => m.sender === 'user');
      const title = firstUserMessage ? firstUserMessage.text.substring(0, 40) + '...' : 'Chat';

      const item = document.createElement("div");
      item.className = "history-item";
      item.innerHTML = `
        <div class="card-content">
          <div class="card-title">${title}</div>
          <div class="card-subtitle">${chat.timestamp} - ${chat.messages.length} messages</div>
        </div>
        <button class="delete-history-btn" data-index="${index}"><span class="material-symbols-outlined">delete</span></button>
      `;

      item.querySelector('.card-content').addEventListener("click", () => {
        loadChat(chat.messages);
        historyPanel.classList.add("hidden");
      });

      historyList.appendChild(item);
    });

    document.querySelectorAll('.delete-history-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const chatIndex = parseInt(e.target.dataset.index);
        chatHistory.splice(chatIndex, 1);
        localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
        loadHistory();
      });
    });
  }

  function loadChat(messages) {
    messagesDiv.innerHTML = "";
    messages.forEach(msg => {
      appendMessage(msg.sender, msg.text);
    });
    saveCurrentChat();
    updateEmptyState();
  }

  function updateEmptyState() {
    const existingEmpty = messagesDiv.querySelector('.empty-state');
    if (messagesDiv.children.length === 0) {
      if (!existingEmpty) {
        const emptyDiv = document.createElement("div");
        emptyDiv.className = "empty-state";
        emptyDiv.innerHTML = `
          <div style="text-align: center; padding: 40px 20px; color: #6c757d;">
            <h3>Welcome to Supply Chain GPT</h3>
            <p>Ask a question below or start with a suggestion.</p>
          </div>
        `;
        messagesDiv.appendChild(emptyDiv);
      }
    } else {
      if (existingEmpty) {
        existingEmpty.remove();
      }
    }
  }
});
