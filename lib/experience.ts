export type ExperienceEntry = {
  role: string;
  org: string;
  dates: string;
  highlights: string[];
};

/** Source of truth: Hrishi's Product Owner CV (Dec 2026). */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Product Owner (Project Officer)",
    org: "Warwick Business School",
    dates: "Sep 2026 to Nov 2026",
    highlights: [
      "Owned the backlog and phased roadmap for WBS Alumni Connect, a web, iOS and Android engagement platform for 65,000+ alumni",
      "Primary contact for US-based vendor PeopleGrove; ran UAT, accessibility testing and launch readiness under a risk, issue and change-control framework",
      "Led a soft launch with 80+ alumni across multiple countries and turned feedback into prioritised fixes ahead of full launch",
      "Embedded UK GDPR compliance in the secure migration of alumni records from Blackbaud CRM",
      "Built three data products: an AI alumni discovery engine for QS ranking evidence, an AI CRM enrichment tool and a Power BI engagement dashboard",
    ],
  },
  {
    role: "Co-founder & Product Lead",
    org: "Invixa AI",
    dates: "Mar 2026 to Sep 2026",
    highlights: [
      "Defined the product vision and MVP for a Google Cloud-backed AI invoice fraud detection platform, now in active pilot",
      "Won 1st place out of 100+ teams at the Google Cloud × NatWest Hackathon Grand Final, securing $25,000 in GCP credits and a place on the NatWest Accelerator",
      "Shaped an 8-step real-time pipeline (OCR, rules, ML anomaly detection, supplier graph analysis, Gemini explainability) scoring invoices in under 2 seconds",
      "Set product success metrics including precision and recall on fraud flags, and owned reporting to investors and partners",
    ],
  },
  {
    role: "Founder & CEO",
    org: "Zenture IT Solutions",
    dates: "Mar 2020 to Sep 2025",
    highlights: [
      "Grew a bootstrapped consultancy with 30% year-on-year revenue growth and 80% client retention, serving clients including the Indian Army and Indian Forest Service",
      "Prioritised roadmaps across 3+ concurrent product lines using usage metrics, NPS and support data",
      "Ran Agile delivery for a 25+ person team, cutting average delivery time by 40% and shipping 20+ solutions on time",
      "Shipped AI into production, including computer-vision wildlife detection for the Maharashtra Forest Department and predictive maintenance for the Indian Army",
    ],
  },
  {
    role: "Founder & CEO",
    org: "Indian Entrepreneurs Magazine",
    dates: "Dec 2022 to Jun 2023",
    highlights: [
      "Grew a B2B media platform to 60,000+ daily active readers in 6 months using audience analytics and content A/B testing",
    ],
  },
];
