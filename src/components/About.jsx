import React, { useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";

function About() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.3 }); // triggers when 30% visible
  const controls = useAnimation();

  React.useEffect(() => {
    if (isInView) {
      controls.start({ opacity: 1, y: 0, transition: { duration: 0.6 } });
    } else {
      controls.start({ opacity: 0, y: 20, transition: { duration: 0.6 } });
    }
  }, [isInView, controls]);

  const highlightStyle = { color: "#ff6f61", fontWeight: "600" };

  return (
    <section
      id="about"
      style={{
        padding: "4rem 2rem",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={controls}
        style={{
          backgroundColor: "#1a1a1a",
          borderRadius: "15px",
          padding: "2rem",
          maxWidth: "900px",
          display: "flex",
          gap: "2rem",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        {/* Profile Picture */}
        <div style={{ flex: "0 0 200px" }}>
          <img
            src="/profile.jpg"
            alt="Mandeep Singh"
            style={{
              width: "200px",
              height: "200px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "3px solid #ff6f61",
            }}
          />
        </div>

        {/* Text */}
        <div style={{ flex: "1 1 0" }}>
          <h2
            style={{
              marginBottom: "1rem",
              color: "#ffffff",
              fontFamily: "'Poppins', sans-serif",
              fontWeight: "700",
              fontSize: "2rem",
              letterSpacing: "1px",
            }}
          >
            About Me
          </h2>

          <motion.p
            animate={controls}
            style={{ marginTop: "1rem", lineHeight: "1.6", color: "#ffffff" }}
          >
            Hi! I'm Mandeep Singh, a passionate web developer specializing in modern
            <span style={highlightStyle}> React</span> and
            <span style={highlightStyle}> Framer Motion</span> to create interactive
            user experiences. I love crafting websites and applications that are
            visually appealing and highly functional.
          </motion.p>

          <motion.p
            animate={controls}
            style={{ marginTop: "1rem", lineHeight: "1.6", color: "#ffffff" }}
          >
            My expertise includes creating responsive portfolios, web apps, and
            animations that engage users while maintaining professional design.
          </motion.p>

          <motion.p
            animate={controls}
            style={{ marginTop: "1rem", lineHeight: "1.6", color: "#ffffff" }}
          >
            Beyond coding, I enjoy solving problems creatively and collaborating
            on projects that push the boundaries of modern web development.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
