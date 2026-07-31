import { motion } from "framer-motion";
import type { Skill } from "./skillsData";

interface Props {
  skill: Skill;
}

export default function SkillPlanet({ skill }: Props) {
  return (
    <motion.div
      className="skill-planet"
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{
        scale: 1.08,
        y: -8,
      }}
      transition={{
        duration: 0.5,
      }}
      viewport={{ once: true }}
      style={{
        borderColor: skill.color,
      }}
    >
      <div className="skill-icon">
        {skill.icon}
      </div>

      <h3>{skill.name}</h3>

      <p>{skill.level}</p>

      <small>{skill.description}</small>
    </motion.div>
  );
}