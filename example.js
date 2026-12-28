'use strict';

// UI-only simulation. No persistence, network transport, SDK or access control.
const byId = id => document.getElementById(id);
const draft = byId('draft');
const thread = byId('thread');
const online = byId('online');
const pending = new Set();

function displayChat(visible) {
  byId('chat').hidden = !visible;
  byId('open').setAttribute('aria-expanded', String(visible));
  (visible ? draft : byId('open')).focus();
}

function canSend() {
  byId('send').disabled = !draft.value.trim();
}

function confirmPending() {
  if (!online.checked) return;
  for (const status of pending) status.textContent = 'Réception simulée';
  pending.clear();
}

byId('open').onclick = () => displayChat(true);
byId('close').onclick = () => displayChat(false);
online.onchange = confirmPending;
draft.oninput = canSend;
byId('form').onsubmit = event => {
  event.preventDefault();
  const text = draft.value.trim();
  if (!text || byId('chat').hidden) return;
  const bubble = document.createElement('li');
  bubble.textContent = text;
  const status = document.createElement('small');
  status.textContent = 'En attente · simulation';
  bubble.append(status);
  thread.append(bubble);
  pending.add(status);
  confirmPending();
  draft.value = '';
  canSend();
  draft.focus();
  thread.scrollTop = thread.scrollHeight;
};
byId('reset').onclick = () => {
  thread.replaceChildren();
  pending.clear();
  online.checked = true;
  draft.value = '';
  canSend();
  displayChat(false);
};
