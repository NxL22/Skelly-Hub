import { createServer } from "http";
import expressApp from "./express.js";

// Encapsulamos el servidor HTTP por si más adelante quieres:
// - sockets (socket.io / ws)
// - timeouts / shutdown ordenado
// - migrar a https
const httpServer = createServer(expressApp);

export default httpServer;
