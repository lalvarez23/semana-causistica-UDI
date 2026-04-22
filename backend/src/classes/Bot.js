/**
 * ============================================================
 *  CLASE BASE: Bot
 *  POO APLICADA:
 *   - ABSTRACCIÓN: Define la estructura general que todo bot
 *     debe tener, ocultando los detalles de implementación.
 *   - ENCAPSULACIÓN: Atributos privados con # y acceso
 *     controlado mediante getters/setters.
 * ============================================================
 */
class Bot {
  // ---- ENCAPSULACIÓN: atributos privados ----
  #name;
  #version;
  #createdAt;

  constructor(name, version = "1.0.0") {
    // Evita que la clase base sea instanciada directamente (abstracción)
    if (new.target === Bot) {
      throw new Error(
        "La clase Bot es abstracta y no puede instanciarse directamente."
      );
    }
    this.#name = name;
    this.#version = version;
    this.#createdAt = new Date();
  }

  // ---- GETTERS (ENCAPSULACIÓN) ----
  get name() {
    return this.#name;
  }

  get version() {
    return this.#version;
  }

  get createdAt() {
    return this.#createdAt;
  }

  // ---- SETTER con validación (ENCAPSULACIÓN) ----
  set name(newName) {
    if (typeof newName !== "string" || newName.trim() === "") {
      throw new Error("El nombre del bot debe ser un texto válido.");
    }
    this.#name = newName;
  }

  /**
   * Método abstracto: debe ser implementado por las clases hijas.
   * POO: ABSTRACCIÓN.
   */
  responder(mensaje) {
    throw new Error(
      "El método responder() debe ser implementado por la clase hija."
    );
  }

  /**
   * Método común a todos los bots. Información básica.
   */
  info() {
    return {
      name: this.#name,
      version: this.#version,
      createdAt: this.#createdAt,
    };
  }
}

module.exports = Bot;