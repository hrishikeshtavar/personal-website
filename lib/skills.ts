export type SkillCategory = {
  title: string;
  skills: string[];
};

/** Mirrors the Core Competencies on Hrishi's Product Owner CV. */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Product Ownership",
    skills: ["Vision & Roadmap", "Backlog Prioritisation", "User Stories", "MVP Scoping", "UAT & Launch Readiness"],
  },
  {
    title: "Discovery & Delivery",
    skills: ["User Research", "A/B Testing", "Product Analytics & NPS", "Agile / Scrum", "Vendor Management"],
  },
  {
    title: "Data & AI",
    skills: ["SQL", "Python", "Power BI (DAX)", "Tableau", "LLMs & RAG", "Vertex AI & BigQuery"],
  },
  {
    title: "Tools & Governance",
    skills: ["Jira", "Confluence", "GitHub", "Google Cloud", "UK GDPR"],
  },
];
