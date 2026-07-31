import "./Projects.css";
import { motion } from "framer-motion";

import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const featured = projects.find(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      className="projects"
      id="projects"
    >
      {/* Background Glow */}
      <div className="projects-blur projects-blur-left"></div>
      <div className="projects-blur projects-blur-right"></div>

      <div className="projects-container">

        <motion.p
          className="section-tag"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          MY PROJECTS
        </motion.p>

        <motion.h2
          className="projects-title"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
        >
          Featured Work &
          <br />
          Real World Projects
        </motion.h2>

        <motion.p
          className="projects-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .4 }}
          viewport={{ once: true }}
        >
          Here are some of the projects I have built while
          learning Full Stack Development, Java, React,
          Firebase and modern web technologies.
          Every project helped me improve my problem-solving
          skills and software development experience.
        </motion.p>

        {/* Featured */}

        {featured && (
          <ProjectCard
            project={featured}
          />
        )}

        {/* Other Projects */}

        <motion.h3
          className="other-projects-title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          More Projects
        </motion.h3>

        <div className="projects-grid">

          {otherProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </div>
    </section>
  );
}