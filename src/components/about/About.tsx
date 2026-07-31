import "./About.css";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h2>About Me</h2>

        <p>
          I'm Mohd Azeem Khan, a Computer Science & Data Science student who
          enjoys building modern web applications, solving DSA problems, and
          exploring AI. I enjoy turning ideas into interactive experiences and
          continuously improving my skills as a software engineer.
        </p>

        <div className="about-stats">
          <div>
            <h3>6.4</h3>
            <span>CGPA</span>
          </div>

          <div>
            <h3>10+</h3>
            <span>Projects</span>
          </div>

          <div>
            <h3>5+</h3>
            <span>Certificates</span>
          </div>

          <div>
            <h3>2027</h3>
            <span>Graduation</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}