import "./Hero.css";
import { motion } from "framer-motion";
import { personal } from "../../data/personal";

export default function Hero() {
  return (
    <section className="hero">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.2
        }}
      >

        <p className="hello">
          Hello, I'm
        </p>

        <h1>
          {personal.name}
        </h1>

        <h2>
          {personal.title}
        </h2>

        <p className="description">
          {personal.description}
        </p>

        <div className="buttons">

          <a
            href={personal.github}
            target="_blank"
          >
            GitHub
          </a>

          <a
            href={personal.linkedin}
            target="_blank"
          >
            LinkedIn
          </a>

          <a
            href={personal.resume}
            target="_blank"
          >
            Resume
          </a>

        </div>

      </motion.div>

    </section>
  );
}