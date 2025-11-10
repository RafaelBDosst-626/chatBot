const avatar = document.getElementById("chat-avatar");
const chatBox = document.getElementById("chat-box");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");
const userInput = document.getElementById("userInput");
const messages = document.getElementById("messages");

// Abrir chat
avatar.addEventListener("click", () => {
  chatBox.classList.toggle("hidden");
  setTimeout(() => chatBox.classList.toggle("show"), 10);

  // Avisos iniciais só se não houver mensagens
  if (messages.childElementCount === 0) {
    showWelcome();
  }
});

// Função para adicionar mensagem
function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = text;
  messages.appendChild(msg);

  // Limite de 8 mensagens
  if (messages.childElementCount > 8) {
    messages.removeChild(messages.firstChild);
  }

  // Scroll automático
  messages.scrollTop = messages.scrollHeight;
}

// Avisos iniciais
function showWelcome() {
  addMessage("👋 Bem-vindo ao chat!", "bot");
  addMessage("ℹ️ Este chat mantém apenas as últimas 8 mensagens.", "bot");
  addMessage("💡 Digite 'reset' ou clique em 'Limpar' para reiniciar.", "bot");
}

// Sistema de respostas simples
function botReply(userText) {
  let response = "Não entendi, pode repetir?";
  
  if (userText.toLowerCase().includes("oi")) {
    response = "Olá! Eu sou o mascote do site.";
  } else if (userText.toLowerCase().includes("segredo")) {
    response = "🎉 Você descobriu um código secreto!";
  } else if (userText.toLowerCase().includes("reset")) {
    clearChat();
    return;
  }

  addMessage(response, "bot");
}

// Enviar mensagem
sendBtn.addEventListener("click", () => {
  const text = userInput.value.trim();
  if (text !== "") {
    addMessage(text, "user");
    botReply(text);
    userInput.value = "";
  }
});

// Enter para enviar
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendBtn.click();
});

// Limpar conversa
clearBtn.addEventListener("click", clearChat);

function clearChat() {
  messages.innerHTML = "";
  showWelcome();
}