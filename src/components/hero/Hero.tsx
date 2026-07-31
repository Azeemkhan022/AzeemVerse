import "./Hero.css";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { useState } from "react";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

import { personal } from "../../data/personal";
import HeroAvatar from "./HeroAvatar";

export default function Hero() {
  const [mouse, setMouse] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="hero"
      className="hero"
      onMouseMove={handleMouseMove}
    >
      <div
        className="mouse-glow"
        style={{
          left: mouse.x,
          top: mouse.y,
        }}
      />

      <div className="hero-container">
        {/* Left Side */}
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="hello">👋 Hello, I'm</p>

          <h1 className="hero-name">
            {personal.name}
          </h1>

          <h2 className="hero-title">
            <Typewriter
              words={[
                "Software Engineer",
                "Full Stack Developer",
                "Java Developer",
                "React Developer",
                "Problem Solver",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={40}
              delaySpeed={1800}
            />
          </h2>

          <p className="description">
            {personal.description}
          </p>

          <div className="tech-stack">
            <span>Java</span>
            <span>React</span>
            <span>TypeScript</span>
            <span>Firebase</span>
            <span>DSA</span>
          </div>

          <div className="buttons">
            <a
              href="/resume.pdf"
              download
            >
              <FaDownload />
              Resume
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
        >
          <HeroAvatar />
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.8,
        }}
      >
        ↓ Scroll to Explore
      </motion.div>
    </section>
  );
}