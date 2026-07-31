import "./Projects.css";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
} from "react-icons/fa";

import type { Project } from "../../types/portfolio";

interface Props {
  project: Project;
}

export default function ProjectCard({
  project,
}: Props) {
  return (
    <motion.article
      className={`project-card ${
        project.featured ? "featured" : ""
      }`}
      initial={{
        opacity: 0,
        y: 60,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: 0.5,
      }}
    >
      {/* IMAGE */}

      <div className="project-image">

        {project.featured && (
          <div className="featured-badge">
            <FaStar />
            Featured Project
          </div>
        )}

        <img
          src={project.image}
          alt={project.title}
        />

        <div className="image-overlay"></div>

      </div>

      {/* CONTENT */}

      <div className="project-content">

        <h3>{project.title}</h3>

        <p>
          {project.description}
        </p>

        {/* TECH STACK */}

        <div className="project-tech">

          {project.technologies.map((tech) => (
            <span key={tech}>
              {tech}
            </span>
          ))}

        </div>

        {/* BUTTONS */}

        <div className="project-buttons">

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
            Source Code
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="live-btn"
          >
            <FaExternalLinkAlt />
            Live Demo
          </a>

        </div>

      </div>
    </motion.article>
  );
}