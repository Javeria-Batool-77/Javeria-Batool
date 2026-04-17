export interface Project {
  name: string
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  imageUrl: string
  skills: string[]
  type: "course" | "hackathon" | "competition"
  project?: Project
}

// The six specializations / professional certificates (all issued through Coursera).
// Certificate images live in public/cert/. The section hides itself if this array is empty.
export const certificates: Certificate[] = [
  {
    id: "1",
    title: "Building AI Agents and Agentic Workflows",
    issuer: "IBM (Coursera) · 3 courses",
    date: "June 11, 2026",
    imageUrl: "/cert/agentic-ai.png",
    skills: ["LangGraph", "LangChain", "CrewAI", "AutoGen", "Agentic RAG"],
    type: "course",
  },
  {
    id: "2",
    title: "AWS Generative AI and AI Agents with Amazon Bedrock",
    issuer: "AWS (Coursera) · 3 courses",
    date: "June 23, 2026",
    imageUrl: "/cert/aws-gen-ai.png",
    skills: ["Amazon Bedrock", "Generative AI", "AI Agents", "LangChain"],
    type: "course",
  },
  {
    id: "3",
    title: "Generative AI Leader",
    issuer: "Google Cloud (Coursera) · 5 courses",
    date: "April 9, 2026",
    imageUrl: "/cert/gen-ai-leader.png",
    skills: ["Generative AI", "Gen AI Agents", "Responsible AI", "Google Cloud"],
    type: "course",
  },
  {
    id: "4",
    title: "Generative AI Fundamentals",
    issuer: "IBM (Coursera) · 5 courses",
    date: "December 18, 2025",
    imageUrl: "/cert/ibm-gen-ai.png",
    skills: ["Prompt Engineering", "Foundation Models", "watsonx", "Hugging Face"],
    type: "course",
  },
  {
    id: "5",
    title: "Applied Python Data Engineering",
    issuer: "Duke University (Coursera) · 3 courses",
    date: "December 19, 2025",
    imageUrl: "/cert/applied-python.png",
    skills: ["Python", "Docker", "Kubernetes", "Spark", "Snowflake", "Data Visualization"],
    type: "course",
  },
  {
    id: "6",
    title: "Meta Back-End Developer",
    issuer: "Meta (Coursera) · 9 courses",
    date: "December 19, 2025",
    imageUrl: "/cert/meta-backend.png",
    skills: ["Python", "Django", "APIs", "Databases", "Version Control"],
    type: "course",
  },
]
