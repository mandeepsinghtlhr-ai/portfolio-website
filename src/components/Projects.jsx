import React from "react";
import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "Realtime Chat App",
      desc: "A MERN stack chat app with socket.io for instant messaging.",
      link: "https://github.com/mandeepsinghtlhr-ai/realtime-chat-app",
    },
    {
      title: "AI Image Generator",
      desc: "Generate creative images using AI and OpenAI API.",
      link: "https://github.com/mandeepsinghtlhr-ai/ai-image-generator",
    },
    {
      title: "Ecommerce Dashboard Vue",
      desc: "A Vue.js-based dashboard for managing ecommerce operations efficiently.",
      link: "https://github.com/mandeepsinghtlhr-ai/ecommerce-dashboard-vue",
    },
    {
      title: "File Upload Demo",
      desc: "A simple demo project for file uploads using modern web technologies.",
      link: "https://github.com/mandeepsinghtlhr-ai/file-upload-demo",
    },
  ];

  return (
    <section id="projects" style={{ padding: "4rem 2rem" }}>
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
        Projects
      </h2>
      <div className="card-grid" style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            className="card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{ scale: 1.05, y: -8 }}
            style={{
              backgroundColor: "#1a1a1a",
              borderRadius: "15px",
              padding: "1.5rem",
              cursor: "pointer",
            }}
          >
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit" }}
              whileHover={{ color: "#ff6f61" }}
              transition={{ duration: 0.15 }}
            >
              <h3
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: "600",
                  fontSize: "1.25rem",
                  marginBottom: "0.5rem",
                }}
              >
                {project.title}
              </h3>
            </motion.a>
            <p style={{ color: "#cccccc", lineHeight: "1.5" }}>{project.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
