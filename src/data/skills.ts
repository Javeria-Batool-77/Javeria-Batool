export interface SkillCategory {
  name: string
  keywords: string[]
}

// Grouped skills — not currently rendered anywhere, kept here so a future "Skills"
// breakdown section can use it directly. Sourced from Javeria's resume.
export const skillCategories: SkillCategory[] = [
  {
    name: "AI & Agentic Systems",
    keywords: ["LLM Agents", "VLMs", "RAG", "Prompt Engineering", "LangChain", "LangGraph", "Temporal", "Computer Use Agents", "OCR-based UI Automation"],
  },
  {
    name: "Software & Backend",
    keywords: ["Python", "SQL", "Dart", "FastAPI", "Django", "Flask", "JWT Authentication"],
  },
  {
    name: "Automation & Infrastructure",
    keywords: ["Playwright", "Browserbase", "Windows UI Automation", "Docker", "GitHub Actions", "CI/CD", "Linux", "GCP", "AWS EC2"],
  },
  {
    name: "Data & Storage",
    keywords: ["MongoDB", "Microsoft SQL Server", "MariaDB", "SQLite", "FAISS", "Hopsworks"],
  },
  {
    name: "Development & Collaboration",
    keywords: ["Git", "GitHub", "Jira", "Confluence"],
  },
]

export const programmingLanguages = ["Python", "SQL", "Dart"]

// Drives the scrolling tech marquee on the homepage (src/components/Skills/SkillIcon.tsx).
// Each entry is a simple-icons slug — see https://simpleicons.org for valid names.
export const techMarquee = [
  "python",
  "fastapi",
  "flask",
  "django",
  "dart",
  "flutter",
  "playwright",
  "docker",
  "githubactions",
  "googlecloud",
  "amazonaws",
  "linux",
  "mongodb",
  "mariadb",
  "sqlite",
  "microsoftsqlserver",
  "langchain",
  "xgboost",
  "streamlit",
  "git",
  "github",
  "jira",
  "confluence",
]
