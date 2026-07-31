export interface Skill {
  id: number;
  name: string;
  icon: string;
  level: string;
  description: string;
  color: string;
}

export const skills: Skill[] = [
  {
    id: 1,
    name: "Java",
    icon: "☕",
    level: "Advanced",
    description: "Core Java, OOP, Collections, JDBC",
    color: "#f97316",
  },
  {
    id: 2,
    name: "React",
    icon: "⚛️",
    level: "Advanced",
    description: "React, Hooks, Router, Vite",
    color: "#38bdf8",
  },
  {
    id: 3,
    name: "Firebase",
    icon: "🔥",
    level: "Intermediate",
    description: "Authentication, Firestore, Hosting",
    color: "#f59e0b",
  },
  {
    id: 4,
    name: "DSA",
    icon: "🧠",
    level: "Intermediate",
    description: "Arrays, Trees, Graphs, DP",
    color: "#22c55e",
  },
  {
    id: 5,
    name: "SQL",
    icon: "🗄️",
    level: "Intermediate",
    description: "Queries, Joins, Normalization",
    color: "#8b5cf6",
  },
  {
    id: 6,
    name: "Git",
    icon: "🌐",
    level: "Intermediate",
    description: "Git, GitHub, Version Control",
    color: "#06b6d4",
  },
];