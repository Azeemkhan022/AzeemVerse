export interface Certificate {
  id: number;
  title: string;
  organization: string;
  category: string;
  date: string;
  image: string;
  type: "pdf" | "image";
  featured: boolean;
  color: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "AI-ML Virtual Internship",
    organization: "Google for Developers • AICTE • EduSkills",
    category: "Internship",
    date: "Jul 2024 - Sep 2024",
    image: "/certificates/ai-ml-google-internship.pdf",
    type: "pdf",
    featured: true,
    color: "#4285F4",
  },

  {
    id: 2,
    title: "Generative AI Virtual Internship",
    organization: "AWS Academy • AICTE • EduSkills",
    category: "Internship",
    date: "Jan 2026 - Mar 2026",
    image: "/certificates/aws-generative-ai-internship.jpeg",
    type: "image",
    featured: true,
    color: "#FF9900",
  },

  {
    id: 3,
    title: "Innovation Ambassador (Foundation Level)",
    organization: "MoE Innovation Cell • AICTE",
    category: "Government Certification",
    date: "22 Apr 2026",
    image: "/certificates/innovation-ambassador-foundation.pdf",
    type: "pdf",
    featured: true,
    color: "#2563EB",
  },

  {
    id: 4,
    title: "Design to Deploy – A Full Stack Web Journey",
    organization: "Softpro India • AKTU",
    category: "Workshop",
    date: "20 Nov 2025",
    image: "/certificates/design-to-deploy-workshop.jpeg",
    type: "image",
    featured: false,
    color: "#8B5CF6",
  },

  {
    id: 5,
    title: "Adobe Generative AI",
    organization: "Adobe",
    category: "Certification",
    date: "2025",
    image: "/certificates/adobe-generative-ai.pdf",
    type: "pdf",
    featured: false,
    color: "#FF0000",
  },

  {
    id: 6,
    title: "Data Structures & Algorithms with Java",
    organization: "Apna College",
    category: "Certification",
    date: "2025",
    image: "/certificates/dsa-java-apna-college.pdf",
    type: "pdf",
    featured: false,
    color: "#00C853",
  },
];