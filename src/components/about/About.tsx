import "./About.css";
import { motion } from "framer-motion";
import EducationCard from "./EducationCard";
import { about } from "../../data/about";
import AboutStats from "./AboutStats";

export default function About() {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-container"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        {/* Left Side */}
        <div className="about-left">
          <div className="about-image-card">
            <img
              src="/images/hero.png"
              alt="Mohd Azeem Khan"
              className="about-image"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="about-right">
          <p className="section-tag">ABOUT ME</p>

          <h2>{about.title}</h2>

          <p className="about-intro">
            {about.intro}
          </p>

          <div className="mission-card">
            <h3>🚀 My Mission</h3>

            <p>{about.mission}</p>
          </div>

          <EducationCard />

            <AboutStats />
        </div>
      </motion.div>
    </section>
  );
}