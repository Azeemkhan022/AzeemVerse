import "./Skills.css";
import { motion } from "framer-motion";

import { skills } from "../../data/skills";
import SkillCard from "./SkillCard";

export default function Skills() {
  return (
    <section
      className="skills"
      id="skills"
    >
      {/* Background Glow */}
      <div className="skills-blur skills-blur-left"></div>
      <div className="skills-blur skills-blur-right"></div>

      <div className="skills-container">

        <motion.p
          className="section-tag"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          MY SKILLS
        </motion.p>

        <motion.h2
          className="skills-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
        >
          Technologies I Work With
        </motion.h2>

        <motion.p
          className="skills-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .4 }}
          viewport={{ once: true }}
        >
          I enjoy building modern web applications using scalable technologies,
          writing clean code, solving Data Structures & Algorithms problems,
          and continuously learning new tools to become a better Software Engineer.
        </motion.p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}