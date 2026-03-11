import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username) return alert("Enter username");
    login(username);      // Sets user in context
    navigate("/dashboard"); // Go to Dashboard
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Team Chat App</h1>
      <input
        placeholder="Enter your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}