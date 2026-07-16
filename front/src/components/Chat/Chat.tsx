import { useEffect, useState } from "react";
import type { SyntheticEvent } from "react";
import type { Socket } from "socket.io-client";
import type { Message } from "../../../../shared/types";
import style from "./Chat.module.css";

interface ChatProps {
  socket: Socket;
  username: string;
}

export default function Chat({ socket, username }: ChatProps) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const receiveMessage = (receivedMessage: Message) => {
      setMessages((currentMessages) => [...currentMessages, receivedMessage]);
    };

    const receiveHistory = (history: Message[]) => {
      setMessages(history);
    };

    socket.on("message_history", receiveHistory);
    socket.on("receive_message", receiveMessage);
    socket.emit("set_username", username);

    return () => {
      socket.off("message_history", receiveHistory);
      socket.off("receive_message", receiveMessage);
    };
  }, [socket, username]);

  const sendMessage = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;

    socket.emit("message", text);
    setMessage("");
  };

  return (
    <div className={style["chat-container"]}>
      <header className={style["chat-header"]}>
        <div>
          <span className={style.eyebrow}>Chat Simulator</span>
          <h1>Conversa</h1>
        </div>
        <span className={style.status}>Conectado</span>
      </header>
      <div className={style["chat-body"]} aria-live="polite">
        {messages.length === 0 ? (
          <div className={style.empty}>As mensagens aparecem aqui.</div>
        ) : (
          messages.map((item, index) => (
            <div
              className={`${style["message-container"]} ${
                item.authorId === socket.id ? style["message-mine"] : ""
              }`}
              key={item.id ?? `${item.authorId}-${index}`}
            >
              <strong>{item.author || "Anônimo"}</strong>
              <div>{item.text}</div>
            </div>
          ))
        )}
      </div>
      <form className={style["chat-footer"]} onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Escreva uma mensagem"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-label="Mensagem"
        />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}
