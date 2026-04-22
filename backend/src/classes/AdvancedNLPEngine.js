const natural = require("natural");
const nlp = require("compromise");
const KnowledgeBase = require("./KnowledgeBase");

/**
 * ============================================================
 *  CLASE: AdvancedNLPEngine
 *  Motor NLP ultra inteligente con recuperación conversacional.
 * ============================================================
 */
class AdvancedNLPEngine {
  #tokenizer;
  #stemmer;
  #tfidf;
  #knowledgeBase;
  #frustrationDetector;

  constructor() {
    this.#tokenizer = new natural.WordTokenizer();
    this.#stemmer = natural.PorterStemmerEs;
    this.#tfidf = new natural.TfIdf();
    this.#knowledgeBase = new KnowledgeBase();
    this.#frustrationDetector = this.#initFrustrationPatterns();

    // Indexa la base de conocimiento en TF-IDF
    this.#indexKnowledgeBase();
  }

  #initFrustrationPatterns() {
    return [
      "no entiendes",
      "no sirves",
      "eres tonto",
      "no me ayudas",
      "mal chatbot",
      "pesimo",
      "horrible",
      "no funciona",
      "ya te dije",
      "otra vez",
      "hablar con humano",
      "quiero un agente",
    ];
  }

  #indexKnowledgeBase() {
    const allIntents = this.#knowledgeBase.getAllIntents();
    for (const intent of allIntents) {
      const response = this.#knowledgeBase.getResponse(intent);
      if (response) {
        this.#tfidf.addDocument(response);
      }
    }
  }

  /**
   * Analiza el mensaje de forma avanzada
   */
  analyze(text, context = null) {
    const normalizado = this.#normalizar(text);

    // 1. Detecta frustración del usuario
    const isFrustrated = this.#detectFrustration(normalizado);
    if (isFrustrated) {
      return {
        intent: "frustration",
        confidence: 1.0,
        metadata: { needsHuman: true },
      };
    }

    // 2. Busca en la base de conocimiento
    const kbResults = this.#knowledgeBase.search(text);

    if (kbResults.length > 0 && kbResults[0].score >= 5) {
      return {
        intent: kbResults[0].intent,
        confidence: Math.min(kbResults[0].score / 15, 1.0),
        metadata: {
          alternativeIntents: kbResults.slice(1, 3).map((r) => r.intent),
          source: "knowledge_base",
        },
      };
    }

    // 3. Análisis de entidades y contexto
    const entities = this.#extractEntities(text);

    // 4. Si hay contexto previo, intenta inferir
    if (context && context.lastIntent) {
      const contextual = this.#inferFromContext(text, context);
      if (contextual) {
        return contextual;
      }
    }

    // 5. Análisis semántico con compromise
    const doc = nlp(text);
    const verbs = doc.verbs().out("array");
    const intent = this.#inferIntentFromVerbs(verbs);

    if (intent) {
      return {
        intent,
        confidence: 0.5,
        metadata: { source: "verb_analysis", entities },
      };
    }

    // 6. Fallback inteligente
    return {
      intent: "unknown",
      confidence: 0.2,
      metadata: { entities, needsHelp: true },
    };
  }

  /**
   * Detecta frustración en el usuario
   */
  #detectFrustration(text) {
    return this.#frustrationDetector.some((pattern) => text.includes(pattern));
  }

  /**
   * Infiere intención desde el contexto previo
   */
  #inferFromContext(text, context) {
    const lastIntent = context.lastIntent;
    const recentMessages = context.getLastUserMessages(3).join(" ").toLowerCase();

    // Si sigue hablando de precios
    if (
      (lastIntent === "planes_precios" || recentMessages.includes("precio")) &&
      (text.includes("si") || text.includes("basico") || text.includes("profesional"))
    ) {
      return {
        intent: "planes_precios",
        confidence: 0.8,
        metadata: { source: "context_inference" },
      };
    }

    // Si sigue hablando de soporte
    if (
      (lastIntent === "soporte_empresarial" ||
        lastIntent === "soporte_tecnico") &&
      !text.includes("precio")
    ) {
      return {
        intent: lastIntent,
        confidence: 0.7,
        metadata: { source: "context_continuation" },
      };
    }

    return null;
  }

  /**
   * Infiere intención desde verbos
   */
  #inferIntentFromVerbs(verbs) {
    const intentMap = {
      quiero: "contacto",
      necesito: "contacto",
      busco: "servicios",
      ofrecen: "servicios",
      cuestan: "planes_precios",
      hacen: "servicios",
      atienden: "horario",
      trabajan: "ubicacion",
    };

    for (const verb of verbs) {
      const normalized = verb.toLowerCase();
      if (intentMap[normalized]) {
        return intentMap[normalized];
      }
    }

    return null;
  }

  /**
   * Extrae entidades mejoradas (CORREGIDO)
   */
  #extractEntities(text) {
    const doc = nlp(text);

    // Extrae entidades disponibles
    const entities = {
      people: [],
      places: [],
      organizations: [],
      numbers: [],
      emails: this.#extractEmails(text),
      phones: this.#extractPhones(text),
      money: [],
      dates: [],
    };

    // Intenta extraer cada tipo de entidad de forma segura
    try {
      entities.people = doc.people().out("array") || [];
    } catch (e) {}

    try {
      entities.places = doc.places().out("array") || [];
    } catch (e) {}

    try {
      entities.organizations = doc.organizations().out("array") || [];
    } catch (e) {}

    try {
      entities.numbers = doc.numbers().out("array") || [];
    } catch (e) {}

    try {
      // money() puede no estar disponible en todas las versiones
      if (typeof doc.money === "function") {
        entities.money = doc.money().out("array") || [];
      }
    } catch (e) {}

    try {
      // dates() puede no estar disponible en todas las versiones
      if (typeof doc.dates === "function") {
        entities.dates = doc.dates().out("array") || [];
      } else {
        // Extracción manual básica de fechas
        entities.dates = this.#extractDatesManual(text);
      }
    } catch (e) {
      entities.dates = this.#extractDatesManual(text);
    }

    return entities;
  }

  /**
   * Extrae fechas manualmente (fallback)
   */
  #extractDatesManual(text) {
    const datePatterns = [
      /\d{1,2}\/\d{1,2}\/\d{2,4}/g, // 12/31/2024
      /\d{1,2}-\d{1,2}-\d{2,4}/g,   // 12-31-2024
      /enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre/gi,
    ];

    const dates = [];
    for (const pattern of datePatterns) {
      const matches = text.match(pattern);
      if (matches) {
        dates.push(...matches);
      }
    }

    return dates;
  }

  /**
   * Obtiene respuesta desde la base de conocimiento
   */
  getResponse(intent) {
    return this.#knowledgeBase.getResponse(intent);
  }

  /**
   * Obtiene sugerencias
   */
  getSuggestions(intent) {
    return this.#knowledgeBase.getSuggestions(intent);
  }

  #normalizar(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s]/g, "")
      .trim();
  }

  #extractEmails(text) {
    const regex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    return text.match(regex) || [];
  }

  #extractPhones(text) {
    const regex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;
    return text.match(regex) || [];
  }
}

module.exports = AdvancedNLPEngine;