import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <section id="contact" style={{ padding: "4rem 2rem" }}>
      <h2
        style={{
          color: "#ffffff",
          fontFamily: "'Poppins', sans-serif",
          fontWeight: "700",
          fontSize: "2rem",
          marginBottom: "2rem",
          letterSpacing: "1px",
        }}
      >
        Contact Me
      </h2>

      <motion.div
        className="card"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          backgroundColor: "#1a1a1a",
          borderRadius: "15px",
          padding: "2rem",
          color: "#ffffff",
          maxWidth: "500px",
        }}
      >
        <p>📧 Email: <a href="mailto:mandeepsingh.tlhr@gmail.com" style={{ color: "#ff6f61" }}>mandeepsingh.tlhr@gmail.com</a></p>
        <p>💻 Github: <a href="https://github.com/mandeepsinghtlhr-ai" target="_blank" rel="noopener noreferrer" style={{ color: "#ff6f61" }}>mandeepsinghtlhr-ai</a></p>
        <p>📱 Phone: <a href="tel:+917609068609" style={{ color: "#ff6f61" }}>+91 7609068609</a></p>
        <p>🌍 Location: <a href="https://www.google.com/maps/place/Talcher,+Odisha,+India" target="_blank" rel="noopener noreferrer" style={{ color: "#ff6f61" }}>Talcher, Odisha</a></p>
      </motion.div>
    </section>
  );
}

export default Contact;
