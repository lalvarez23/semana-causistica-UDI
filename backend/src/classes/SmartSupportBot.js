const Bot = require("./Bot");
const AdvancedNLPEngine = require("./AdvancedNLPEngine");
const ConversationContext = require("./ConversationContext");

/**
 * ============================================================
 *  CLASE: SmartSupportBot
 *  Bot ultra inteligente que NUNCA se pierde.
 * ============================================================
 */
class SmartSupportBot extends Bot {
  #nlpEngine;
  #context;
  #empresa;
  #failedAttemptsCount;

  constructor(name = "SupportBot", empresa = "TechSolutions") {
    super(name, "3.0.0");
    this.#nlpEngine = new AdvancedNLPEngine();
    this.#context = new ConversationContext();
    this.#empresa = empresa;
    this.#failedAttemptsCount = 0;
  }

  /**
   * Responde de forma ultra inteligente
   */
  responder(mensaje) {
    // Analiza con el motor NLP avanzado
    const analysis = this.#nlpEngine.analyze(mensaje.text, this.#context);

    // Guarda en contexto
    this.#context.addMessage(mensaje, analysis.intent);

    // Manejo especial de frustración
    if (analysis.intent === "frustration") {
      this.#failedAttemptsCount = 0;
      return this.#handleFrustration();
    }

    // Obtiene respuesta
    let respuesta;

    if (analysis.confidence >= 0.6) {
      // Alta confianza
      respuesta = this.#nlpEngine.getResponse(analysis.intent);
      this.#failedAttemptsCount = 0;

      if (!respuesta) {
        respuesta = this.#generateSmartResponse(analysis);
      }
    } else if (analysis.confidence >= 0.3) {
      // Confianza media - clarifica
      respuesta = this.#clarify(analysis);
      this.#failedAttemptsCount++;
    } else {
      // Baja confianza - recuperación inteligente
      respuesta = this.#smartRecovery(analysis);
      this.#failedAttemptsCount++;
    }

    // Si falla mucho, escala
    if (this.#failedAttemptsCount >= 2) {
      respuesta += "\n\n⚠️ Parece que no te estoy ayudando bien. ¿Prefieres que te conecte con un asesor humano?";
      this.#failedAttemptsCount = 0;
    }

    // Agrega sugerencias inteligentes
    const suggestions = this.#nlpEngine.getSuggestions(analysis.intent);
    if (suggestions && analysis.confidence >= 0.6) {
      respuesta += `\n\n💡 También puedes:\n${suggestions.map((s) => `• ${s}`).join("\n")}`;
    }

    return respuesta;
  }

  /**
   * Maneja frustración del usuario
   */
  #handleFrustration() {
    return (
      "😔 Lamento mucho no estar siendo útil.\n\n" +
      "Déjame conectarte con un **asesor humano especializado** que puede ayudarte mejor.\n\n" +
      "📞 Opciones inmediatas:\n" +
      "• Llamar al: +57 300 555 7890\n" +
      "• WhatsApp: +57 300 555 7890\n" +
      "• Email: soporte@techsolutions.com\n\n" +
      "O si prefieres, puedo agendar una llamada. ¿Qué horario te viene bien?"
    );
  }

  /**
   * Clarifica cuando no está seguro
   */
  #clarify(analysis) {
    const intentMap = {
      planes_precios: "información sobre **precios y planes**",
      servicios: "nuestros **servicios**",
      contacto: "**información de contacto**",
      soporte_empresarial: "**soporte técnico**",
      empresa_info: "información sobre **TechSolutions**",
    };

    const intentDesc = intentMap[analysis.intent] || "eso";

    return (
      `Creo que estás preguntando sobre ${intentDesc}, pero no estoy 100% seguro.\n\n` +
      "¿Podrías reformular tu pregunta? Por ejemplo:\n" +
      "• '¿Cuáles son sus servicios?'\n" +
      "• '¿Cuánto cuestan los planes?'\n" +
      "• 'Quiero hablar con un asesor'\n\n" +
      "O simplemente dime con tus palabras qué necesitas."
    );
  }

  /**
   * Recuperación inteligente cuando no entiende
   */
  #smartRecovery(analysis) {
    const history = this.#context.history;

    // Si es el primer mensaje
    if (history.length <= 2) {
      return (
        "¡Hola! Soy SupportBot de TechSolutions. 👋\n\n" +
        "Puedo ayudarte con:\n" +
        "✅ Información sobre nuestros **servicios**\n" +
        "✅ **Precios** y planes\n" +
        "✅ **Soporte técnico**\n" +
        "✅ Conectarte con un **asesor**\n" +
        "✅ Agendar **demos**\n\n" +
        "¿Qué necesitas?"
      );
    }

    // Busca palabras clave en el mensaje
    const text = analysis.metadata.entities || {};
    const hasEmail = text.emails && text.emails.length > 0;
    const hasPhone = text.phones && text.phones.length > 0;

    if (hasEmail || hasPhone) {
      const contact = hasEmail ? text.emails[0] : text.phones[0];
      this.#context.updateProfile("email", contact);
      return (
        `Perfecto, guardé tu contacto: **${contact}**.\n\n` +
        "¿En qué puedo ayudarte específicamente? Puedo darte información sobre:\n" +
        "• Servicios y soluciones\n" +
        "• Precios y cotizaciones\n" +
        "• Soporte técnico\n" +
        "• Agendar una reunión"
      );
    }

    // Recuperación contextual
    const recentTopics = this.#context.getLastUserMessages(3);
    if (recentTopics.some((msg) => msg.includes("precio") || msg.includes("costo"))) {
      return "¿Sigues interesado en los precios? Te puedo explicar nuestros tres planes detalladamente o enviarte una cotización personalizada.";
    }

    // Fallback final mejorado
    return (
      "No estoy seguro de entender bien. 🤔\n\n" +
      "Para ayudarte mejor, ¿podrías decirme si buscas:\n" +
      "1️⃣ Información de **servicios**\n" +
      "2️⃣ **Precios** y cotizaciones\n" +
      "3️⃣ **Soporte técnico**\n" +
      "4️⃣ Hablar con un **asesor humano**\n\n" +
      "O simplemente cuéntame con tus palabras qué necesitas."
    );
  }

  /**
   * Genera respuesta inteligente cuando no hay predefinida
   */
  #generateSmartResponse(analysis) {
    return (
      "Entiendo tu consulta. Déjame conectarte con la información correcta.\n\n" +
      "Mientras tanto, ¿te gustaría que un asesor te contacte directamente? " +
      "Puedo agendar una llamada o enviarte información por email."
    );
  }

  resetContext() {
    this.#context.reset();
    this.#failedAttemptsCount = 0;
  }

  getSessionStats() {
    return {
      duration: this.#context.sessionDuration,
      messageCount: this.#context.history.length,
      userProfile: this.#context.userProfile,
      lastIntent: this.#context.lastIntent,
      failedAttempts: this.#failedAttemptsCount,
    };
  }

  get empresa() {
    return this.#empresa;
  }
}

module.exports = SmartSupportBot;