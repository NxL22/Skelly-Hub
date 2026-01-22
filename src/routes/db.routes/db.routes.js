import { Router } from "express";
import sequelize from "../../config/db.js";

const dbRoutes = Router();

// Ping rápido de BBDD: sirve para saber si Sequelize y Postgres están OK.
// - 200 => conectó y respondió
// - 500 => no pudo autenticar (credenciales/host/puerto/db caído)
dbRoutes.get("/ping", async (_req, res) => {
  try {
    // authenticate() hace un handshake/login sin tocar modelos.
    await sequelize.authenticate();

    // Query mínima para confirmar que también puede ejecutar SQL.
    await sequelize.query("SELECT 1");

    res.json({
      ok: true,
      db: {
        dialect: sequelize.getDialect(),
      },
      message: "DB connected via Sequelize",
      at: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: "DB connection failed",
      // Mensaje corto para debug; no expone secretos
      error: error?.message || String(error),
    });
  }
});

export default dbRoutes;
