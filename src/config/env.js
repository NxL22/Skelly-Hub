import dotenv from "dotenv";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Carga el archivo back/.env aunque ejecutes el comando desde la raíz del proyecto.
// Esto evita el típico problema: "dotenv.config()" no encuentra el .env dependiendo
// de desde dónde corras `node back/main.js`.
dotenv.config({ path: join(__dirname, "../../.env") });
