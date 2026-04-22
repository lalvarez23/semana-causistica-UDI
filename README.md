# 🤖 TechSolutions Chatbot

Chatbot inteligente desarrollado para la empresa **TechSolutions** como caso práctico de la asignatura **Programación III**. Implementa los principios de **Programación Orientada a Objetos (POO)** con un stack **Node.js + Express** (backend) y **React** (frontend).

## 🧱 Arquitectura
techsolutions-chatbot/
├── backend/   → API REST con Node.js + Express
└── frontend/  → Interfaz de chat con React
## 🎯 Principios POO aplicados

| Principio       | Implementación                                           |
| --------------- | -------------------------------------------------------- |
| **Abstracción** | Clase base `Bot` (no instanciable directamente)          |
| **Herencia**    | `SupportBot extends Bot`                                 |
| **Encapsulación** | Atributos privados `#` con getters/setters             |
| **Polimorfismo**  | Método `responder()` con comportamiento según intención |

## 🚀 Instalación y Ejecución

### Requisitos previos
- Node.js 18+ y npm

### 1. Backend

```bash
cd backend
npm install
npm start
```

Servidor en `http://localhost:3001`.

Endpoints:
- `GET  /health` → verifica estado del servidor
- `POST /message` → envía mensaje al chatbot
  - Body: `{ "text": "Hola" }`

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm start
```

Se abre en `http://localhost:3000`.

## 💬 Intenciones que entiende el bot

- Saludo / Despedida
- Ayuda general
- Soporte técnico
- Precios y planes
- Información de contacto
- Agradecimientos

## 🧪 Prueba rápida (sin frontend)

```bash
curl -X POST http://localhost:3001/message \
  -H "Content-Type: application/json" \
  -d '{"text":"Hola, necesito soporte"}'
```

## 👨‍💻 Autor

Proyecto académico - Ingeniería de Sistemas - UDI.