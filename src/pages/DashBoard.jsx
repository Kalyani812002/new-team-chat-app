import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [messages, setMessages] = useState(
    JSON.parse(localStorage.getItem("messages")) || []
  );
  const [text, setText] = useState("");
  const scrollRef = useRef(null);

  const sendMessage = () => {
    if (!text || !user) return;
    const newMsg = { sender: user?.name, content: text };
    const updatedMessages = [...messages, newMsg];
    setMessages(updatedMessages);
    localStorage.setItem("messages", JSON.stringify(updatedMessages));
    setText("");
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!user) {
    return <div style={{ textAlign: "center", marginTop: "50px" }}>Loading...</div>;
  }

  return (
    <div>
      <Navbar logout={logout} />
      <div
        style={{
          border: "1px solid gray",
          height: "400px",
          width: "50%",
          margin: "20px auto",
          padding: "10px",
          overflowY: "scroll",
          background: "#f9f9f9",
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            ref={i === messages.length - 1 ? scrollRef : null}
            style={{
              textAlign: m.sender === user?.name ? "right" : "left",
              margin: "5px 0",
            }}
          >
            <b>{m.sender}: </b>
            {m.content}
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message"
          style={{ padding: "5px", width: "300px" }}
        />
        <button
          onClick={sendMessage}
          style={{ padding: "5px 10px", marginLeft: "10px" }}
        >
          Send
        </button>
      </div>
    </div>
  );
}