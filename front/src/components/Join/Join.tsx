import { useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { io } from "socket.io-client";
import type { Socket } from "socket.io-client";
import { SERVER_URL } from "../../config";
import style from "./Join.module.css";

interface JoinProps {
  setChatVisibility: Dispatch<SetStateAction<boolean>>;
  setSocket: Dispatch<SetStateAction<Socket | null>>;
  setUsername: Dispatch<SetStateAction<string>>;
}

export default function Join({ setChatVisibility, setSocket, setUsername }: JoinProps) {
  const usernameRef = useRef<HTMLInputElement>(null);
  const pendingSocketRef = useRef<Socket | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    return () => {
      pendingSocketRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!toastMessage) return;

    const timeoutId = window.setTimeout(() => {
      setToastMessage("");
    }, 4500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toastMessage]);

  const handleSubmit = () => {
    const username = usernameRef.current?.value.trim() ?? "";
    if (!username || isConnecting) return;

    setIsConnecting(true);
    setToastMessage("");

    const socket = io(SERVER_URL, {
      autoConnect: false,
      timeout: 5000,
    });

    pendingSocketRef.current = socket;

    socket.once("connect", () => {
      pendingSocketRef.current = null;
      setUsername(username);
      setSocket(socket);
      setChatVisibility(true);
      setIsConnecting(false);
    });

    socket.once("connect_error", () => {
      socket.disconnect();
      pendingSocketRef.current = null;
      setIsConnecting(false);
      setToastMessage("Não foi possível conectar ao servidor.");
    });

    socket.connect();
  };

  return (
    <>
      <form
        className={style["join-container"]}
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit();
        }}
      >
        <div className={style.brand}>
          <span className={style.mark} aria-hidden="true" />
          <span>Chat Simulator</span>
        </div>
        <div className={style.copy}>
          <h1>Entre na conversa</h1>
          <p>Use um nome simples para começar.</p>
        </div>
        <input ref={usernameRef} placeholder="Seu nome" aria-label="Seu nome" />
        <button type="submit" disabled={isConnecting}>
          {isConnecting ? "Conectando..." : "Entrar"}
        </button>
      </form>

      {toastMessage && (
        <div className={style.toast} role="alert" aria-live="assertive">
          <span className={style["toast-icon"]} aria-hidden="true">
            !
          </span>
          <div className={style["toast-content"]}>
            <strong>Erro de conexão</strong>
            <span>{toastMessage}</span>
          </div>
          <button
            className={style["toast-close"]}
            type="button"
            aria-label="Fechar aviso"
            onClick={() => setToastMessage("")}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
