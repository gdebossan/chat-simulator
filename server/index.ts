import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import type { Message } from "../shared/types";

interface ClientToServerEvents {
  set_username: (username: string) => void;
  message: (text: string) => void;
}

interface ServerToClientEvents {
  message_history: (history: Message[]) => void;
  receive_message: (message: Message) => void;
}

interface InterServerEvents {
  ping: () => void;
}

interface SocketData {
  username?: string;
}

const app = express();
const server = createServer(app);
const io = new Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>(
  server,
  {
    cors: { origin: "http://localhost:5173" },
  },
);

const PORT = Number(process.env.PORT) || 3001;
const MESSAGE_HISTORY_LIMIT = 100;
const messageHistory: Message[] = [];

io.on("connection", (socket) => {
  socket.on("set_username", (username) => {
    if (typeof username !== "string") return;

    const trimmedUsername = username.trim();
    socket.data.username = trimmedUsername || "Anônimo";
    socket.emit("message_history", messageHistory);
  });

  socket.on("message", (text) => {
    if (typeof text !== "string") return;

    const trimmedText = text.trim();
    if (!trimmedText) return;

    const message: Message = {
      id: `${Date.now()}-${socket.id}`,
      text: trimmedText,
      authorId: socket.id,
      author: socket.data.username || "Anônimo",
    };

    messageHistory.push(message);
    if (messageHistory.length > MESSAGE_HISTORY_LIMIT) {
      messageHistory.shift();
    }

    io.emit("receive_message", message);
  });
});

server.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}.`));
