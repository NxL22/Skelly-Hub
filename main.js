import dotenv from "dotenv";
dotenv.config();

// Importá asociaciones/modelos antes de sync
import "./src/entities/index.js";           // exporta modelos
import "./src/entities/associations.js";    // define hasOne/belongsTo

import sequelize from "./src/config/db.js";
import httpServer from "./src/config/http.js";

async function bootstrap() {
    const PORT = process.env.PORT || 3002;

    try {
        await sequelize.authenticate();
        console.log("Conexión a la base de datos OK.");

        const isDev = (process.env.NODE_ENV ?? "development") !== "production";

        await sequelize.sync({
            force: isDev,   // en dev dropea y recrea
            alter: !isDev,  // en prod NO uses alter; idealmente migraciones
        });

        console.log("Base de datos sincronizada correctamente.");

        httpServer.listen(PORT, () => {
            console.log(`Servidor escuchando en el puerto ${PORT}`);
        });
    } catch (error) {
        console.error("Error during initialization:", error);
        process.exitCode = 1;
    }
}

bootstrap();
