import React from "react";

const Navbar = ({ logout }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 50px",
        background: "#eee",
      }}
    >
      <h2>Team Chat App</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Navbar;