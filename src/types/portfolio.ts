// ===========================
// Personal
// ===========================

export interface PersonalInfo {
  name: string;
  shortName: string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  portfolio: string;
  resume: string;
  avatar: string;
}

// ===========================
// Skills
// ===========================

export interface Skill {
  id: number;
  name: string;

  category:
    | "Language"
    | "Frontend"
    | "Backend"
    | "Database"
    | "Tool"
    | "Cloud"
    | "AI";

  level: number;

  color: string;

  planet: string;

  icon: string;
}

// ===========================
// Projects
// ===========================

export interface Project {
  id: number;

  title: string;

  description: string;

  image: string;

  github: string;

  live: string;

  technologies: string[];

  featured: boolean;
}

// ===========================
// Education
// ===========================

export interface Education {
  id: number;

  degree: string;

  institute: string;

  duration: string;

  score: string;
}

// ===========================
// Experience
// ===========================

export interface Experience {
  id: number;

  title: string;

  organization: string;

  duration: string;

  description: string[];
}

// ===========================
// Certificates
// ===========================

export interface Certificate {
  id: number;

  title: string;

  organization: string;

  image: string;

  credential?: string;
}

// ===========================
// Social Links
// ===========================

export interface Social {
  id: number;

  name: string;

  icon: string;

  url: string;
}