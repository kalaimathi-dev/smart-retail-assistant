function sendMessage() {
  const userInput = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  const userMessage = userInput.value.trim();
  if (!userMessage) return;

  // Add user message
  chatBox.innerHTML += `<div class="message user">You: ${userMessage}</div>`;

  // Generate bot response
  const botReply = getBotReply(userMessage);
  chatBox.innerHTML += `<div class="message bot">Assistant: ${botReply}</div>`;

  userInput.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(message) {
  const msg = message.toLowerCase();
  if (msg.includes("checkout")) return "The checkout is near the exit on the ground floor.";
  if (msg.includes("offers")) return "Buy 1 Get 1 Free on shirts. 20% off on shoes.";
  if (msg.includes("where") && msg.includes("jackets")) return "Men’s jackets are in aisle 4 near the trial room.";
  if (msg.includes("discount")) return "Yes! 30% off on winter collection till Sunday.";
  return "Sorry, I didn’t understand that. Can I help with store location or offers?";
}
