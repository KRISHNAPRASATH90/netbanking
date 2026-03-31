// server.js
const express = require("express");
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const app = express();
app.use(express.json());

console.log("index.js worked")
// Track WhatsApp client state
let isClientReady = false;

// Initialize WhatsApp Client with persistent session
const client = new Client({
  authStrategy: new LocalAuth(), // Saves login session, no QR every time
});

client.on("qr", (qr) => {
  isClientReady = false;
  console.log("📱 Scan this QR code with your WhatsApp app:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  isClientReady = true;
  console.log("✅ WhatsApp client is ready and connected!");
});

client.on("authenticated", () => {
  console.log("🔐 WhatsApp session authenticated successfully.");
});

client.on("auth_failure", () => {
  console.error("❌ Authentication failed! Please re-scan QR code.");
});

client.on("disconnected", (reason) => {
  isClientReady = false;
  console.log("🔴 WhatsApp client disconnected:", reason);
  console.log("Reinitializing client...");
  client.initialize(); // Reconnect automatically
});

client.initialize();

// ========================
// API ENDPOINT
// ========================
app.post("/send", async (req, res) => {
    console.log("sending message")
  const { number, message } = req.body;

  // 1️⃣ Validate request body
  if (!number || !message) {
    return res.status(400).json({ error: "Number and message are required." });
  }

  // 2️⃣ Check if WhatsApp client is ready
  if (!isClientReady) {
    return res.status(503).json({
      error:
        "WhatsApp client not connected. Please scan the QR code in the terminal first.",
    });
  }

  // 3️⃣ Format chat ID
  const chatId = number.includes("@c.us") ? number : `${number}@c.us`;

  try {
    await client.sendMessage(chatId, message);
    console.log(`✅ Message sent to ${number}: ${message}`);
    res.json({ status: "success", message: "Message sent successfully!" });
  } catch (err) {
    console.error("❌ Error sending message:", err);
    res.status(500).json({ error: "Failed to send message" });
  }
});

app.listen(4000, () =>
  console.log("🚀 Server running on http://localhost:4000")
);
