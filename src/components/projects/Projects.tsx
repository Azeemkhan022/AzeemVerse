import "./Projects.css";
import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const featured = projects.find((project) => project.featured);

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="section-tag">MY WORK</p>

        <h2 className="projects-title">
          Featured Projects
        </h2>

        {featured && (
          <ProjectCard project={featured} />
        )}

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