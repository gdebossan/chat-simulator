import { useEffect, useState } from "react";
import type { Socket } from "socket.io-client";
import "./App.css";
import Join from "./components/Join/Join";
import Chat from "./components/Chat/Chat";

function App() {
  const [chatVisibility, setChatVisibility] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [username, setUsername] = useState("");

  useEffect(() => {
    return () => {
      socket?.disconnect();
    };
  }, [socket]);

  return (
    <main className="app-shell">
      {chatVisibility && socket ? (
        <Chat socket={socket} username={username} />
      ) : (
        <Join
          setSocket={setSocket}
          setUsername={setUsername}
          setChatVisibility={setChatVisibility}
        />
      )}
    </main>
  );
}

export default App;
