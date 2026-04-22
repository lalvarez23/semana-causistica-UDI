/**
 * ============================================================
 *  CLASE: KnowledgeBase
 *  Base de conocimiento completa de TechSolutions.
 *  POO: ENCAPSULACIÓN de toda la información empresarial.
 * ============================================================
 */
class KnowledgeBase {
  #data;
  #synonyms;

  constructor() {
    this.#initializeData();
    this.#initializeSynonyms();
  }

  #initializeData() {
    this.#data = {
      empresa_info: {
        patterns: [
          "que es techsolutions",
          "quienes son",
          "a que se dedican",
          "informacion de la empresa",
          "que hacen ustedes",
          "cuentame de ustedes",
          "empresa",
          "sobre techsolutions",
        ],
        responses: [
          "TechSolutions es una empresa colombiana especializada en soporte técnico y desarrollo de soluciones digitales para pequeñas y medianas empresas. 🚀\n\nNos enfocamos en:\n• Automatización de procesos\n• Desarrollo de software a medida\n• Soporte técnico empresarial\n• Chatbots inteligentes",
          "Somos TechSolutions, tu aliado tecnológico. Ayudamos a empresas a crecer mediante soluciones digitales innovadoras, desde chatbots hasta sistemas completos de gestión.",
        ],
        keywords: ["techsolutions", "empresa", "quienes", "informacion", "dedicar"],
      },

      servicios: {
        patterns: [
          "que servicios ofrecen",
          "servicios",
          "que hacen",
          "que pueden hacer por mi empresa",
          "que ofrecen",
          "productos",
          "soluciones",
        ],
        responses: [
          "Nuestros servicios principales son:\n\n🔧 **Soporte Técnico**\n• Mantenimiento de sistemas\n• Resolución de problemas\n• Monitoreo 24/7\n\n💻 **Desarrollo de Software**\n• Aplicaciones web\n• Sistemas a medida\n• APIs y microservicios\n\n🤖 **Automatización**\n• Chatbots inteligentes\n• RPA (automatización de procesos)\n• Integración de sistemas\n\n📊 **Consultoría TI**\n• Auditorías tecnológicas\n• Optimización de procesos\n• Transformación digital",
        ],
        keywords: ["servicios", "ofrecer", "hacer", "productos", "soluciones"],
      },

      soporte_empresarial: {
        patterns: [
          "soporte empresas",
          "ayuda para mi empresa",
          "soporte tecnico empresarial",
          "tienen soporte para negocios",
          "soporte corporativo",
          "asistencia tecnica",
        ],
        responses: [
          "Sí, ofrecemos **soporte técnico especializado** para empresas:\n\n✅ Soporte remoto y presencial\n✅ Mesa de ayuda 24/7\n✅ Mantenimiento preventivo\n✅ Gestión de incidentes\n✅ Actualizaciones y respaldos\n\n¿Quieres que un asesor te contacte para evaluar tus necesidades?",
          "Tenemos planes de soporte adaptados a cada empresa. Nuestro equipo puede resolver desde problemas simples hasta crisis críticas. ¿Qué tipo de soporte necesitas?",
        ],
        keywords: ["soporte", "empresarial", "ayuda", "asistencia", "tecnico"],
      },

      automatizacion: {
        patterns: [
          "chatbot",
          "automatizacion",
          "automatizar procesos",
          "bots para empresas",
          "inteligencia artificial",
          "ia",
          "bot",
        ],
        responses: [
          "🤖 Desarrollamos chatbots inteligentes como el que estás usando ahora.\n\n**Beneficios:**\n• Atención 24/7 sin descanso\n• Reduce costos operativos hasta 70%\n• Respuestas instantáneas\n• Escala a miles de usuarios simultáneos\n• Integración con CRM y bases de datos\n\n**Casos de uso:**\n• Servicio al cliente\n• Ventas y lead generation\n• Soporte técnico nivel 1\n• Reservas y citas\n\n¿Te gustaría ver una demo?",
        ],
        keywords: ["chatbot", "automatizar", "bot", "ia", "inteligencia"],
      },

      planes_precios: {
        patterns: [
          "planes",
          "precios",
          "cuanto cuesta",
          "tarifas",
          "cotizacion",
          "cuanto vale",
          "precio",
          "costo",
        ],
        responses: [
          "💰 **Planes TechSolutions**\n\n📦 **BÁSICO** - $350.000/mes\n• Soporte 8x5 (lunes a viernes)\n• 1 técnico asignado\n• Hasta 20 tickets/mes\n• Respuesta en 4 horas\n\n🚀 **PROFESIONAL** - $750.000/mes\n• Soporte 24/7\n• Equipo dedicado\n• Tickets ilimitados\n• Respuesta en 1 hora\n• Chatbot básico incluido\n\n💎 **EMPRESARIAL** - Desde $1.500.000/mes\n• Todo lo anterior +\n• Desarrollo a medida\n• Consultoría mensual\n• SLA garantizado\n• Gerente de cuenta\n\n¿Cuál se ajusta mejor a tus necesidades?",
        ],
        keywords: ["precio", "plan", "cuanto", "costo", "tarifa", "cotizar"],
      },

      ubicacion: {
        patterns: [
          "donde estan",
          "ubicacion",
          "direccion",
          "en que ciudad trabajan",
          "oficina",
          "sede",
        ],
        responses: [
          "📍 Operamos en **toda Colombia** de forma remota.\n\nNuestra sede principal está en **Bucaramanga, Santander**, pero atendemos empresas en:\n• Bogotá\n• Medellín\n• Cali\n• Barranquilla\n• Y todo el país\n\nTrabajamos 100% digital, lo que nos permite brindarte soporte rápido sin importar dónde estés.",
        ],
        keywords: ["ubicacion", "donde", "direccion", "ciudad", "oficina"],
      },

      contacto: {
        patterns: [
          "telefono",
          "numero",
          "correo",
          "contacto",
          "como los contacto",
          "email",
          "whatsapp",
        ],
        responses: [
          "📞 **Contáctanos**\n\n✉️ Email: soporte@techsolutions.com\n📱 WhatsApp: +57 300 555 7890\n☎️ Teléfono: +57 (7) 643 2100\n🌐 Web: www.techsolutions.com.co\n\n**Horario de atención:**\nLunes a Viernes: 8:00 AM - 6:00 PM\nSábados: 9:00 AM - 1:00 PM\n\n¿Prefieres que te llame un asesor?",
        ],
        keywords: ["contacto", "telefono", "correo", "email", "whatsapp"],
      },

      horario: {
        patterns: [
          "horario",
          "horas de atencion",
          "cuando atienden",
          "disponibilidad",
          "a que hora",
        ],
        responses: [
          "⏰ **Horarios de atención**\n\n🕐 Lunes a Viernes: 8:00 AM - 6:00 PM\n🕐 Sábados: 9:00 AM - 1:00 PM\n❌ Domingos y festivos: Cerrado\n\n**Nota:** El chat está disponible 24/7, pero agentes humanos solo en horario laboral.\n\nPara soporte 24/7, contrata el plan Profesional o Empresarial.",
        ],
        keywords: ["horario", "hora", "cuando", "disponible", "atienden"],
      },

      mision_vision: {
        patterns: [
          "mision",
          "vision",
          "objetivo de la empresa",
          "valores",
          "proposito",
        ],
        responses: [
          "🎯 **Misión**\nBrindar soluciones tecnológicas eficientes que impulsen el crecimiento y la transformación digital de las empresas colombianas.\n\n🔭 **Visión**\nSer la empresa líder en automatización y soporte digital para PYMES en Latinoamérica para 2030.\n\n💎 **Valores**\n• Innovación constante\n• Compromiso con el cliente\n• Calidad en cada entrega\n• Transparencia y ética",
        ],
        keywords: ["mision", "vision", "objetivo", "valores", "proposito"],
      },

      casos_exito: {
        patterns: [
          "casos de exito",
          "clientes",
          "testimonios",
          "referencias",
          "quienes usan",
          "empresas que usan",
        ],
        responses: [
          "🏆 **Casos de Éxito**\n\n📊 **Retail SAS** - Reducción del 65% en tiempo de respuesta\n🏥 **Clínica Salud Total** - Automatización de citas, 40% más eficiente\n🏭 **Industrias del Norte** - Sistema ERP que aumentó productividad 50%\n🏪 **Cadena de Supermercados** - Chatbot que atiende 2,000 consultas/día\n\nTenemos más de 150 clientes satisfechos en Colombia.",
        ],
        keywords: ["casos", "exito", "clientes", "testimonios", "referencias"],
      },

      tecnologias: {
        patterns: [
          "que tecnologias usan",
          "con que trabajan",
          "lenguajes de programacion",
          "stack tecnologico",
          "herramientas",
        ],
        responses: [
          "💻 **Stack Tecnológico**\n\n**Backend:**\n• Node.js, Python, Java\n• Express, Django, Spring Boot\n\n**Frontend:**\n• React, Vue, Angular\n• HTML5, CSS3, TypeScript\n\n**Bases de datos:**\n• PostgreSQL, MongoDB, MySQL\n\n**Cloud & DevOps:**\n• AWS, Azure, Google Cloud\n• Docker, Kubernetes\n\n**IA & Chatbots:**\n• Natural Language Processing\n• TensorFlow, OpenAI APIs\n\nTrabajamos con tecnologías modernas y escalables.",
        ],
        keywords: ["tecnologia", "programacion", "lenguaje", "stack", "herramienta"],
      },

      demo: {
        patterns: [
          "demo",
          "demostracion",
          "prueba",
          "ver funcionando",
          "mostrar",
          "ejemplo",
        ],
        responses: [
          "📺 ¡Claro! Puedo agendar una **demostración personalizada** para ti.\n\n**¿Qué te gustaría ver?**\n• Chatbot en acción\n• Sistema de tickets\n• Dashboard de reportes\n• Integración con tu CRM\n\nLas demos duran 30-45 minutos. ¿Qué día y hora te viene bien?",
        ],
        keywords: ["demo", "demostracion", "prueba", "mostrar", "ejemplo"],
      },

      integraciones: {
        patterns: [
          "integraciones",
          "integrar",
          "conectar",
          "api",
          "compatibilidad",
          "funciona con",
        ],
        responses: [
          "🔌 **Integraciones Disponibles**\n\n**CRMs:**\n• Salesforce, HubSpot, Zoho\n\n**Comunicación:**\n• WhatsApp Business, Telegram, Slack\n\n**E-commerce:**\n• Shopify, WooCommerce, Mercado Libre\n\n**Pagos:**\n• PayU, Wompi, Stripe\n\n**Otros:**\n• Google Workspace, Microsoft 365\n• Zapier (conecta con 5,000+ apps)\n\nSi necesitas algo específico, lo desarrollamos.",
        ],
        keywords: ["integracion", "integrar", "api", "conectar", "compatibilidad"],
      },

      garantia: {
        patterns: [
          "garantia",
          "que pasa si falla",
          "seguro",
          "respaldo",
          "sla",
        ],
        responses: [
          "✅ **Garantía y SLA**\n\n**Todos los planes incluyen:**\n• 99.9% uptime garantizado\n• Soporte sin costo adicional\n• Respaldos automáticos diarios\n• Actualizaciones incluidas\n\n**Plan Empresarial además incluye:**\n• SLA con penalidades\n• Compensación por downtime\n• Soporte prioritario\n\nTu tranquilidad es nuestra prioridad.",
        ],
        keywords: ["garantia", "falla", "seguro", "respaldo", "sla"],
      },
    };
  }

  #initializeSynonyms() {
    // Diccionario de sinónimos para mejorar detección
    this.#synonyms = {
      empresa: ["compañia", "negocio", "organizacion", "firma"],
      servicio: ["producto", "solucion", "oferta"],
      precio: ["costo", "tarifa", "valor", "cuota", "pago"],
      ayuda: ["asistencia", "soporte", "apoyo", "auxilio"],
      problema: ["error", "falla", "bug", "inconveniente", "issue"],
      quiero: ["necesito", "requiero", "busco", "me gustaria"],
      hablar: ["contactar", "comunicar", "conversar", "charlar"],
      hacer: ["realizar", "ejecutar", "desarrollar", "crear"],
    };
  }

  /**
   * Busca en la base de conocimiento
   */
  search(query) {
    const normalizado = query.toLowerCase();
    const results = [];

    for (const [intent, data] of Object.entries(this.#data)) {
      let score = 0;

      // Busca coincidencias en patterns
      for (const pattern of data.patterns) {
        if (normalizado.includes(pattern)) {
          score += 10;
        }
      }

      // Busca coincidencias en keywords
      for (const keyword of data.keywords) {
        if (normalizado.includes(keyword)) {
          score += 5;
        }
      }

      // Busca sinónimos
      for (const [word, synonyms] of Object.entries(this.#synonyms)) {
        if (normalizado.includes(word)) {
          for (const keyword of data.keywords) {
            if (synonyms.includes(keyword)) {
              score += 3;
            }
          }
        }
      }

      if (score > 0) {
        results.push({ intent, score, data });
      }
    }

    // Ordena por score
    results.sort((a, b) => b.score - a.score);
    return results;
  }

  /**
   * Obtiene respuesta para una intención
   */
  getResponse(intent) {
    const data = this.#data[intent];
    if (!data) return null;

    const responses = data.responses;
    return responses[Math.floor(Math.random() * responses.length)];
  }

  /**
   * Obtiene todas las intenciones disponibles
   */
  getAllIntents() {
    return Object.keys(this.#data);
  }

  /**
   * Obtiene sugerencias basadas en intención
   */
  getSuggestions(currentIntent) {
    const suggestions = {
      empresa_info: ["Ver servicios", "Conocer precios", "Solicitar demo"],
      servicios: ["Ver precios", "Casos de éxito", "Hablar con asesor"],
      planes_precios: ["Comparar planes", "Solicitar cotización", "Ver demo"],
      contacto: ["Ver horarios", "Agendar llamada", "Chat con asesor"],
      default: ["Servicios", "Precios", "Contacto", "Demo"],
    };

    return suggestions[currentIntent] || suggestions.default;
  }
}

module.exports = KnowledgeBase;