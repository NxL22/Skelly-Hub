import express from "express";
import cors from "cors";
import userRoutes from "../routes/user.routes/user.routes.js";
import dbRoutes from "../routes/db.routes/db.routes.js";


// Crea la instancia principal de Express
const expressApp = express();

// Habilita CORS para permitir peticiones desde cualquier origen
// (Útil mientras desarrollas; más adelante lo restringimos a tu frontend)
expressApp.use(
  cors({
    origin: "*",
    allowedHeaders: ["Content-Type", "Authorization", "reset", "pos"],
    methods: ["GET", "PUT", "POST", "DELETE", "PATCH"],
  }),
);

// Permite recibir JSON en el body
expressApp.use(express.json());

// Rutas
// Prefija las rutas de usuario con /user
expressApp.use("/user", userRoutes);

// Rutas de base de datos (útil para verificar conexión rápido)
// GET /db/ping
expressApp.use("/db", dbRoutes);

// Endpoint básico para saber si el server está vivo
expressApp.get("/health", (_req, res) => {
  res.json({ ok: true, name: "Skelly Hub API" });
});

// manejo de errores genéricos
expressApp.use((error, _req, res, _next) => {
  const status = error.status || 500;
  const message = error.message || error;
  res.status(status).send(message);
});

export default expressApp;
