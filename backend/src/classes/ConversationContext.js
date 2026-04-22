/**
 * ============================================================
 *  CLASE: ConversationContext
 *  Mantiene el contexto de la conversación para respuestas
 *  más inteligentes y personalizadas.
 *  POO: ENCAPSULACIÓN de la historia conversacional.
 * ============================================================
 */
class ConversationContext {
  #history;
  #userProfile;
  #sessionStart;
  #lastIntent;

  constructor() {
    this.#history = [];
    this.#userProfile = {
      name: null,
      email: null,
      company: null,
      preferences: [],
    };
    this.#sessionStart = new Date();
    this.#lastIntent = null;
  }

  // Agrega un mensaje al historial
  addMessage(message, intent = null) {
    this.#history.push({
      text: message.text,
      sender: message.sender,
      timestamp: message.timestamp,
      intent: intent,
    });

    if (intent) {
      this.#lastIntent = intent;
    }

    // Limita el historial a los últimos 20 mensajes
    if (this.#history.length > 20) {
      this.#history.shift();
    }
  }

  // Actualiza el perfil del usuario
  updateProfile(key, value) {
    if (this.#userProfile.hasOwnProperty(key)) {
      this.#userProfile[key] = value;
    }
  }

  // Getters
  get history() {
    return [...this.#history];
  }

  get lastIntent() {
    return this.#lastIntent;
  }

  get userProfile() {
    return { ...this.#userProfile };
  }

  get sessionDuration() {
    return Math.floor((new Date() - this.#sessionStart) / 1000);
  }

  // Obtiene los últimos N mensajes del usuario
  getLastUserMessages(n = 3) {
    return this.#history
      .filter((msg) => msg.sender === "user")
      .slice(-n)
      .map((msg) => msg.text);
  }

  // Verifica si se mencionó algo recientemente
  wasMentionedRecently(keyword, lastN = 5) {
    const recent = this.#history.slice(-lastN);
    return recent.some((msg) =>
      msg.text.toLowerCase().includes(keyword.toLowerCase())
    );
  }

  // Limpia el contexto
  reset() {
    this.#history = [];
    this.#lastIntent = null;
  }
}

module.exports = ConversationContext;