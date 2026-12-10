export type Certificate = {
  name: string;
  issuer: string;
  /** Optional: hidden when not provided. */
  date?: string;
  status: "Certified" | "In progress";
};

export const CERTIFICATES: Certificate[] = [
  { name: "Certified Scrum Product Owner (CSPO)", issuer: "Scrum Alliance", status: "Certified" },
  { name: "Certified ScrumMaster (CSM)", issuer: "Scrum Alliance", status: "Certified" },
  { name: "Project Management Professional (PMP)", issuer: "PMI", date: "Application accepted", status: "In progress" },
  { name: "Certified in Cybersecurity (CC)", issuer: "ISC2", status: "Certified" },
  { name: "Jira Fundamentals", issuer: "Atlassian", status: "Certified" },
  { name: "Data Analysis with Python", issuer: "IBM", status: "Certified" },
];
