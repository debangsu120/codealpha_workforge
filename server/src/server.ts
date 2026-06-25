import http from "http";
import app from "./app.js";
import { config } from "./config/index.js";
import { setupSocket } from "./socket/index.js";

const server = http.createServer(app);
const io = setupSocket(server);

server.listen(config.port, () => {
  console.log(`WorkForge API running on http://localhost:${config.port}`);
  console.log(`WebSocket server ready`);
});

export { io };
