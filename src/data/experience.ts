export interface ExperienceItem {
  id: number
  title: string
  company: string
  period: string
  description: string
  technologies: string[]
  logo: string
}

// `logo` is optional in practice — leave it as "" and the card shows a neutral building icon.
// To add one, drop the image in public/experience/ and set e.g. "/experience/devsinc.png".
export const experiences: ExperienceItem[] = [
  {
    id: 1,
    title: "AI/ML Engineer",
    company: "Devsinc",
    period: "January 2026 - Present",
    description:
      "Building AI automation systems for healthcare access and delivery using LLM agents, multimodal AI, computer vision, and workflow orchestration. Built agent-execution and task-routing components with checkpoint recovery and human-in-the-loop controls for a distributed EHR desktop automation platform running on Windows VMs, and DOM-interaction, form-completion, and vision-assisted fallback logic for an autonomous medical enrollment agent that recovers from failures via screenshot analysis and replanning.",
    technologies: ["LLM Agents", "FastAPI", "Temporal", "Playwright", "Computer Vision", "Gemini", "Claude"],
    logo: "/experience/devsinc.png",
  },
  {
    id: 2,
    title: "Data Science Intern",
    company: "10Pearls",
    period: "July 2025 - September 2025",
    description:
      "Engineered and deployed a production-ready MLOps pipeline for 72-hour AQI forecasting in Lahore — an autoregressive XGBoost model (R² ≈ 0.91) served through a Flask API, with automated daily retraining on GitHub Actions, Hopsworks as feature store and model registry, and a Streamlit dashboard for live predictions.",
    technologies: ["Python", "XGBoost", "Flask", "Hopsworks", "GitHub Actions", "Streamlit"],
    logo: "/experience/10pearls.jpg",
  },
  {
    id: 3,
    title: "Frontend Developer Intern",
    company: "NETSOL Technologies, Ltd.",
    period: "August 2024 - September 2024",
    description:
      "Developed a responsive Content Management System for the company website using HTML, Bootstrap, and JavaScript, working directly with the Head of Web Development to improve responsiveness and the user experience across screen sizes.",
    technologies: ["HTML", "Bootstrap", "JavaScript"],
    logo: "/experience/netsol.png",
  },
  {
    id: 4,
    title: "Accounts Head",
    company: "White Horse Paints (Green Paint Industries)",
    period: "February 2021 - January 2026",
    description:
      "Progressed from Accounts Assistant to Accounts Head, leading accounting operations across three territories and 150+ dealer accounts while completing a full-time CS degree. Digitized paper-based records, redesigned reporting workflows, and influenced accounting-software design by advocating for user-centered workflows.",
    technologies: ["Operations", "Team Leadership", "Excel", "Process Design"],
    logo: "",
  },
]
