import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to Team Chat App</h1>
      <p>Go to Login to start chatting!</p>

      <Link to="/login">
        <button
          style={{
            padding: "10px 20px",
            marginTop: "20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Login
        </button>
      </Link>
    </div>
  );
};

export default Home;