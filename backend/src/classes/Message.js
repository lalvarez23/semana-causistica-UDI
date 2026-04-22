/**
 * ============================================================
 *  CLASE: Message
 *  POO APLICADA:
 *   - ENCAPSULACIÓN: atributos privados + getters.
 *  Representa un mensaje enviado por el usuario o por el bot.
 * ============================================================
 */
class Message {
  #text;
  #sender;   // "user" o "bot"
  #timestamp;

  constructor(text, sender) {
    if (!text || typeof text !== "string") {
      throw new Error("El texto del mensaje es obligatorio.");
    }
    if (!["user", "bot"].includes(sender)) {
      throw new Error("El remitente debe ser 'user' o 'bot'.");
    }
    this.#text = text.trim();
    this.#sender = sender;
    this.#timestamp = new Date();
  }

  // ---- GETTERS ----
  get text() {
    return this.#text;
  }

  get sender() {
    return this.#sender;
  }

  get timestamp() {
    return this.#timestamp;
  }

  /**
   * Normaliza el texto (minúsculas, sin tildes) para análisis NLP.
   */
  normalizar() {
    return this.#text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  toJSON() {
    return {
      text: this.#text,
      sender: this.#sender,
      timestamp: this.#timestamp,
    };
  }
}

module.exports = Message;