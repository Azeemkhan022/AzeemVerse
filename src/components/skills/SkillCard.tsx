import "./Skills.css";
import { motion } from "framer-motion";
import type { Skill } from "../../data/skills";

interface Props {
  skill: Skill;
}

export default function SkillCard({ skill }: Props) {
  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.05,
        y: -8,
      }}
      transition={{
        duration: 0.4,
      }}
      viewport={{ once: true }}
      style={{
        borderColor: skill.color,
      }}
    >
      <div
        className="skill-icon"
        style={{ color: skill.color }}
      >
        {skill.icon}
      </div>

      <h3>{skill.title}</h3>

      <p className="skill-level">
        {skill.level}
      </p>

      <ul className="tech-list">
        {skill.technologies.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </motion.div>
  );
}