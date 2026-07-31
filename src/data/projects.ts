import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    id: 1,
    title: "SafeZone",
    description:
      "A disaster management platform that helps users find shelters, hospitals, emergency services, and send SOS alerts using a modern React + Firebase architecture.",
    image: "/images/projects/safezone.png",
    github: "https://github.com/Azeemkhan022/SafeZone-22",
    live: "https://safezone-22.vercel.app",
    technologies: [
      "React",
      "Vite",
      "Firebase",
      "JavaScript",
      "Leaflet",
      "CSS",
    ],
    featured: true,
  },

  {
    id: 2,
    title: "Rhopalocera",
    description:
      "A modern music streaming web application with an elegant responsive interface.",
    image: "/images/projects/rhopalocera.png",
    github: "https://github.com/Azeemkhan022/Rhopalocera",
    live: "https://azeemkhan022.github.io/Rhopalocera/",
    technologies: [
      "HTML",
      "CSS",
    ],
    featured: false,
  },

  {
    id: 3,
    title: "Tic Tac Toe",
    description:
      "A browser-based Tic Tac Toe game built using JavaScript with responsive gameplay.",
    image: "/images/projects/tictactoe.png",
    github: "https://github.com/Azeemkhan022/Tic-Tac-Toe",
    live: "https://azeemkhan022.github.io/Tic-Tac-Toe/",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    featured: false,
  },

  {
    id: 4,
    title: "CSS Interface",
    description:
      "A responsive website which has decent use of CSS and HTML.",
    image: "/images/projects/css.png",
    github: "https://github.com/Azeemkhan022/CSS-mini-project",
    live: "https://azeemkhan022.github.io/CSS-mini-project/",
    technologies: [
      "HTML",
      "CSS",
    ],
    featured: false,
  },
];