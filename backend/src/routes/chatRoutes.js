const express = require("express");
const SmartSupportBot = require("../classes/SmartSupportBot");
const Message = require("../classes/Message");

const router = express.Router();
const sessions = new Map();

function getBot(sessionId) {
  if (!sessions.has(sessionId)) {
    sessions.set(sessionId, new SmartSupportBot());
  }
  return sessions.get(sessionId);
}

router.get("/health", (req, res) => {
  const bot = new SmartSupportBot();
  res.json({
    status: "OK",
    version: "3.0.0 - Ultra Intelligent",
    bot: bot.info(),
    activeSessions: sessions.size,
    timestamp: new Date(),
  });
});

router.post("/message", (req, res) => {
  try {
    const { text, sessionId = "default" } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        error: "Debes enviar un campo 'text' de tipo string.",
      });
    }

    const bot = getBot(sessionId);
    const userMessage = new Message(text, "user");
    const respuestaTexto = bot.responder(userMessage);
    const botMessage = new Message(respuestaTexto, "bot");

    res.json({
      user: userMessage.toJSON(),
      bot: botMessage.toJSON(),
      sessionStats: bot.getSessionStats(),
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error.message });
  }
});

router.post("/reset", (req, res) => {
  const { sessionId = "default" } = req.body;

  if (sessions.has(sessionId)) {
    const bot = sessions.get(sessionId);
    bot.resetContext();
  }

  res.json({ message: "Contexto reiniciado", sessionId });
});

router.get("/stats/:sessionId", (req, res) => {
  const { sessionId } = req.params;

  if (!sessions.has(sessionId)) {
    return res.status(404).json({ error: "Sesión no encontrada" });
  }

  const bot = sessions.get(sessionId);
  res.json(bot.getSessionStats());
});

module.exports = router;