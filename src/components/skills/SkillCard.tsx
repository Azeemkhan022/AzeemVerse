import "./Skills.css";
import { motion } from "framer-motion";
import type { Skill } from "../../data/skills";

interface Props {
  skill: Skill;
  index: number;
}

const progress: Record<string, number> = {
  Advanced: 90,
  Intermediate: 75,
  Beginner: 55,
};

export default function SkillCard({
  skill,
  index,
}: Props) {
  return (
    <motion.div
      className="skill-card"
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      whileHover={{
        y: -12,
        scale: 1.02,
      }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
      }}
      viewport={{
        once: true,
      }}
      style={{
        borderColor: skill.color,
      }}
    >
      {/* Top */}

      <div className="skill-top">

        <div
          className="skill-icon"
          style={{
            background: `${skill.color}22`,
            color: skill.color,
          }}
        >
          {skill.icon}
        </div>

        <div className="skill-heading">
          <h3>{skill.title}</h3>

          <span
            className="skill-level"
            style={{
              color: skill.color,
            }}
          >
            {skill.level}
          </span>
        </div>

      </div>

      {/* Progress */}

      <div className="progress-wrapper">

        <div className="progress-header">
          <span>Proficiency</span>

          <span>
            {progress[skill.level]}%
          </span>
        </div>

        <div className="progress-bar">

          <motion.div
            className="progress-fill"
            style={{
              background: skill.color,
            }}
            initial={{
              width: 0,
            }}
            whileInView={{
              width: `${progress[skill.level]}%`,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.2,
            }}
          />

        </div>

      </div>

      {/* Technologies */}

      <div className="tech-tags">

        {skill.technologies.map((tech) => (
          <span
            key={tech}
            style={{
              borderColor: skill.color,
            }}
          >
            {tech}
          </span>
        ))}

      </div>

    </motion.div>
  );
}