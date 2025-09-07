// DOM Elements
const chatMessages = document.getElementById('chat-messages');
const messageSender = document.getElementById('message-sender');
const messageText = document.getElementById('message-text');
const sendButton = document.getElementById('send-button');
const clearChatButton = document.getElementById('clear-chat');
const saveChatButton = document.getElementById('save-chat');

// Load chat from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
  loadChat();
});

// Send message when button is clicked
sendButton.addEventListener('click', sendMessage);

// Send message when Enter is pressed
messageText.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

// Clear chat
clearChatButton.addEventListener('click', () => {
  if (confirm('Are you sure you want to clear the chat?')) {
    chatMessages.innerHTML = '';
    localStorage.removeItem('whatsappChat');
  }
});

// Save chat as screenshot
saveChatButton.addEventListener('click', saveAsScreenshot);

// Function to send a message
function sendMessage() {
  const text = messageText.value.trim();
  const sender = messageSender.value;
  
  if (text === '') return;
  
  const timestamp = new Date();
  const timeString = timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  // Create message element
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', sender);
  messageDiv.innerHTML = `
    ${escapeHtml(text)}
    <div class="message-time">${timeString}</div>
  `;
  
  chatMessages.appendChild(messageDiv);
  
  // Clear input
  messageText.value = '';
  messageText.focus();
  
  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
  
  // Save to localStorage
  saveChat();
}

// Function to save chat to localStorage
function saveChat() {
  const messages = [];
  document.querySelectorAll('.message').forEach(msg => {
    const sender = msg.classList.contains('sender') ? 'sender' : 'receiver';
    const text = msg.innerHTML.split('<')[0].trim();
    const time = msg.querySelector('.message-time').textContent;
    
    messages.push({ sender, text, time });
  });
  
  localStorage.setItem('whatsappChat', JSON.stringify(messages));
}

// Function to load chat from localStorage
function loadChat() {
  const savedChat = localStorage.getItem('whatsappChat');
  
  if (savedChat) {
    const messages = JSON.parse(savedChat);
    
    messages.forEach(msg => {
      const messageDiv = document.createElement('div');
      messageDiv.classList.add('message', msg.sender);
      messageDiv.innerHTML = `
        ${escapeHtml(msg.text)}
        <div class="message-time">${msg.time}</div>
      `;
      
      chatMessages.appendChild(messageDiv);
    });
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
}

import html2canvas from 'html2canvas';

// Function to save chat as screenshot
function saveAsScreenshot() {
  if (chatMessages.children.length === 0) {
    alert('Chat is empty! Add some messages first.');
    return;
  }
  
  // Check if html2canvas is available
  if (typeof html2canvas === 'undefined') {
    alert('Screenshot functionality requires the html2canvas library. Please include it in your project.');
    console.error('html2canvas library not found');
    return;
  }
  
  html2canvas(chatMessages).then(canvas => {
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'whatsapp-chat.png';
    link.href = image;
    link.click();
  });
}

// Utility function to escape HTML
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Add some sample messages if chat is empty
if (!localStorage.getItem('whatsappChat')) {
  // Add sample messages after a short delay to show transition
  setTimeout(() => {
    if (chatMessages.children.length === 0) {
      addSampleMessage('sender', 'Hello there! 👋');
      addSampleMessage('receiver', 'Hi! How are you?');
      addSampleMessage('sender', 'I\'m good, thanks! Just wanted to show you this cool chat generator.');
      addSampleMessage('receiver', 'That\'s awesome! 😍');
      saveChat();
    }
  }, 1000);
}

// Function to add sample messages
function addSampleMessage(sender, text) {
  const timestamp = new Date();
  const timeString = timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', sender);
  messageDiv.innerHTML = `
    ${escapeHtml(text)}
    <div class="message-time">${timeString}</div>
  `;
  
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}