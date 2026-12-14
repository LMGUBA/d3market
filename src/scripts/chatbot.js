'use strict';

// Asistente virtual conectado a un webhook de n8n.
// Envía { action: 'sendMessage', sessionId, chatInput } y muestra `output`.
const panel = document.querySelector('#chatbot');
const messages = panel.querySelector('.chatbot-messages');
const form = panel.querySelector('.chatbot-form');
const input = panel.querySelector('#chatbot-input');
const sendButton = panel.querySelector('.chatbot-send');
const closeButton = panel.querySelector('.chatbot-close');
const fabToggle = document.querySelector('.contact-fab-toggle');
const webhook = panel.dataset.webhook;
const fallbackUrl = panel.dataset.fallback;

function createSessionId() {
  return window.crypto?.randomUUID?.() ?? `web-${Date.now()}-${Math.random()}`;
}

// La conversación se mantiene mientras la pestaña siga abierta.
let sessionId;
try {
  sessionId = sessionStorage.getItem('d3-chat-session');
  if (!sessionId) {
    sessionId = createSessionId();
    sessionStorage.setItem('d3-chat-session', sessionId);
  }
} catch {
  sessionId = createSessionId();
}

function openChat() {
  fabToggle?.setAttribute('aria-expanded', 'true');
  panel.hidden = false;
  requestAnimationFrame(() => panel.classList.add('is-open'));
  input.focus();
}

function closeChat() {
  fabToggle?.setAttribute('aria-expanded', 'false');
  panel.classList.remove('is-open');
  panel.addEventListener(
    'transitionend',
    () => {
      if (!panel.classList.contains('is-open')) panel.hidden = true;
    },
    { once: true },
  );
  setTimeout(() => {
    if (!panel.classList.contains('is-open')) panel.hidden = true;
  }, 400);
  fabToggle?.focus();
}

function addMessage(text, from) {
  const item = document.createElement('li');
  item.className = `chatbot-message is-${from}`;
  item.textContent = text;
  messages.append(item);
  messages.scrollTop = messages.scrollHeight;
  return item;
}

function addFallback() {
  const item = document.createElement('li');
  item.className = 'chatbot-message is-bot is-error';
  item.append('No pude conectarme con el asistente en este momento. ');
  const link = document.createElement('a');
  link.href = fallbackUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Escríbenos por WhatsApp';
  item.append(link, ' y te respondemos enseguida.');
  messages.append(item);
  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const item = document.createElement('li');
  item.className = 'chatbot-message is-bot is-typing';
  item.setAttribute('aria-label', 'El asistente está escribiendo');
  item.innerHTML = '<span></span><span></span><span></span>';
  messages.append(item);
  messages.scrollTop = messages.scrollHeight;
  return item;
}

// n8n puede responder { output }, [{ output }] o texto plano.
function readReply(data) {
  const value = Array.isArray(data) ? data[0] : data;
  if (typeof value === 'string') return value;
  return value?.output ?? value?.text ?? value?.message ?? '';
}

async function send(text) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60000);
  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'sendMessage',
        sessionId,
        chatInput: text,
      }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const type = response.headers.get('content-type') ?? '';
    const data = type.includes('application/json')
      ? await response.json()
      : await response.text();
    return readReply(data).trim();
  } finally {
    clearTimeout(timeout);
  }
}

let busy = false;
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text || busy) return;

  busy = true;
  sendButton.disabled = true;
  addMessage(text, 'user');
  input.value = '';
  input.style.height = '';
  const typing = showTyping();

  try {
    const reply = await send(text);
    typing.remove();
    if (reply) addMessage(reply, 'bot');
    else addFallback();
  } catch {
    typing.remove();
    addFallback();
  } finally {
    busy = false;
    sendButton.disabled = false;
    input.focus();
  }
});

// Enter envía; Shift + Enter hace un salto de línea.
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});
input.addEventListener('input', () => {
  input.style.height = '';
  input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
});

fabToggle?.addEventListener('click', () => panel.hidden || !panel.classList.contains('is-open') ? openChat() : closeChat());
closeButton.addEventListener('click', closeChat);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !panel.hidden) closeChat();
});
