import React from "react";

function Header() {
  return (
    <header style={{ padding: "20px", textAlign: "center", background: "#282c34", color: "white" }}>
      <h1>My Portfolio</h1>
      <nav>
        <a href="#about" style={{ margin: "0 10px", color: "white" }}>About</a>
        <a href="#projects" style={{ margin: "0 10px", color: "white" }}>Projects</a>
        <a href="#contact" style={{ margin: "0 10px", color: "white" }}>Contact</a>
      </nav>
    </header>
  );
}

export default Header;
