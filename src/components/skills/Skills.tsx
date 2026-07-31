import "./Skills.css";

import { skills } from "../../data/skills";
import SkillCard from "./SkillCard";

export default function Skills() {
  return (
    <section
      className="skills"
      id="skills"
    >
      <div className="skills-container">

        <p className="section-tag">
          MY SKILLS
        </p>

        <h2 className="skills-title">
          Technologies I Work With
        </h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
            />
          ))}
        </div>

      </div>
    </section>
  );
}