import "./Skills.css";

import { skills } from "./skillsData";
import SkillPlanet from "./SkillPlanet";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="skills-heading">
        Skills Galaxy
      </h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <SkillPlanet
            key={skill.id}
            skill={skill}
          />
        ))}
      </div>
    </section>
  );
}