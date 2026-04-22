const express = require("express");
const cors = require("cors");
const chatRoutes = require("./routes/chatRoutes");

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/", chatRoutes);

// Inicialización del servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor TechSolutions escuchando en http://localhost:${PORT}`);
  console.log(`   GET  /health   -> estado del servidor`);
  console.log(`   POST /message  -> enviar mensaje al chatbot`);
});