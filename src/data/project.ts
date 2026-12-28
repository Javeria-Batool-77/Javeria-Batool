export interface ProjectEntry {
  title: string
  description: string
  fullDescription: string
  techStack: string[]
  githubUrl?: string
  backendUrl?: string
  deployedUrl?: string
  category: string
  imageUrl?: string
  motivation?: string
  lessonLearnt?: string
}

// Javeria's showcased work: professional projects from her resume, followed by projects
// built independently and at university. To add a screenshot, drop the image in
// public/projects/ and set `imageUrl: "/projects/your-file.png"` on that entry. Projects
// without an image show a neutral placeholder. `githubUrl` / `deployedUrl` are optional —
// the Devsinc projects are proprietary, so they have no public repo.
export const projects: ProjectEntry[] = [
  {
    title: "Distributed EHR Desktop Automation Agent",
    description:
      "Distributed desktop-automation platform running healthcare workflows inside EHR systems across a fleet of Windows VMs",
    fullDescription:
      "A distributed desktop automation platform that executes healthcare workflows inside EHR environments, combining Windows VM infrastructure, workflow orchestration, and AI-driven task execution. I build agent-execution and task-routing components with checkpoint recovery and human-in-the-loop controls so long-running automation tasks can pause, hand off to a person, and resume safely, and I work on debugging and reliability improvements that keep the system dependable at real-world healthcare scale.",
    techStack: ["Python", "FastAPI", "Temporal", "Windows Automation", "Claude", "Gemini Vision"],
    category: "automation",
  },
  {
    title: "Autonomous Vision-Driven Medical Enrollment Agent",
    description:
      "LLM-driven agent that completes multi-step enrollment workflows across unfamiliar web portals, recovering from failures with vision",
    fullDescription:
      "An autonomous healthcare enrollment agent combining LLM reasoning, browser automation, and vision-based recovery to complete multi-step enrollment workflows across web portals it has never seen. I built agent components for DOM interaction, form completion, and navigation across varied portal implementations, plus vision-assisted fallback logic that recovers from automation failures through screenshot-based analysis and replanning.",
    techStack: ["Python", "Playwright", "Browserbase", "Gemini", "Vision Models", "LLM Agents"],
    category: "ai",
  },
  {
    title: "Automated 2FA Authentication & Session Management",
    description:
      "Production batched 2FA login system that clears OTP verification through voice integration and reuses authenticated browser sessions",
    fullDescription:
      "A production batched two-factor login system that groups pending enrollments per tenant and portal, clears OTP verification through Retell voice integration, and reuses authenticated browser contexts across isolated user sessions. Batching is database-backed and driven by Temporal Schedules with overlap skipping, atomic batch caps, per-portal single-flight execution, idempotent intake, and tenant login locks with liveness-based reclaim. It includes DOM-level pre-authentication checks, automated re-authentication, OTP retry logic, human handoffs on credential failure, and cancellation fencing, and has been validated across 160+ automated test cases.",
    techStack: ["Python", "Temporal", "Playwright", "Retell AI", "MariaDB", "Voice Agents"],
    category: "automation",
  },
  {
    title: "Shared Observability Platform",
    description:
      "Unified Python observability package — tracing, metrics, logging and PHI-safe error tracking — across AI services",
    fullDescription:
      "A unified Python observability package integrating OpenTelemetry tracing, metrics, structured logging, and Sentry across multiple AI services with per-signal kill switches. It includes PHI-safe Sentry scrubbing that redacts names, MRNs, dates of birth, and SSNs, HTTP metric cardinality controls using route-template allow-lists, request tagging for tenant, request ID, and user, and graceful shutdown for Temporal workers. Unified Grafana dashboards bring metrics, logs, and traces together, and the package is integrated across 9 Helm-deployed services with 70+ automated CI tests.",
    techStack: ["Python", "OpenTelemetry", "Sentry", "Grafana", "Helm", "Temporal"],
    category: "backend",
  },
  {
    title: "AQI Forecasting Pipeline",
    description:
      "Production MLOps pipeline forecasting Lahore's air quality 72 hours ahead, with automated daily retraining and a live dashboard",
    fullDescription:
      "An end-to-end MLOps pipeline in Python for 72-hour AQI forecasting in Lahore. An autoregressive XGBoost model (R² ≈ 0.91) serves continuous forecasts through a Flask API. Data fetching, feature engineering, and daily model retraining and versioning are automated with GitHub Actions CI/CD, with Hopsworks as the feature store and model registry for train/serve consistency, and live predictions are visualized in a Streamlit dashboard. Built during my internship at 10Pearls.",
    techStack: ["Python", "XGBoost", "Flask", "Hopsworks", "GitHub Actions", "Streamlit"],
    githubUrl: "https://github.com/Javeria-Batool-77/aqi_analysis",
    category: "ml",
  },
  {
    title: "YouTube Transcript RAG Chatbot",
    description:
      "Chat with any YouTube video — answers grounded only in the transcript, with timestamped sources you can jump to",
    fullDescription:
      "A RAG chatbot that downloads a YouTube video's captions, chunks and embeds them with Gemini embeddings into a FAISS index, and answers questions using only what was said in the video — replying \"I don't know based on the video\" when the transcript doesn't cover it. Every answer cites the transcript passages it used, each linking to that exact moment in the video. It supports conversation memory, one-click summaries, many YouTube link formats, a caption-language picker, transcript and chat downloads, adjustable retrieval depth, and a per-video token and cost estimate, all in a Streamlit interface.",
    techStack: ["Python", "Streamlit", "Gemini", "FAISS", "RAG", "LangChain"],
    githubUrl: "https://github.com/Javeria-Batool-77/youtube_transcript_chatbot",
    category: "ai",
  },
  {
    title: "Upcomes TV — IPTV Streaming App",
    description:
      "Final year project: a branded IPTV app with live TV, movies, series, subscriptions and recommendations, built for a UK client",
    fullDescription:
      "My final year project: a custom IPTV streaming app for Upcomes TV, a UK-based IPTV provider that relied on third-party apps requiring server-URL authentication and offered no brand identity or control over updates. The Flutter app lets users sign up, buy a subscription and pay in-app, then stream live channels, movies and TV shows with search and filters, favourites, continue-watching and watch history, and a profile and settings area. The FastAPI backend provides authentication with password recovery, content and Xtream-service integration, payments, search history and a content-similarity recommendation engine.",
    techStack: ["Flutter", "Dart", "Python", "FastAPI", "REST APIs", "Xtream API"],
    githubUrl: "https://github.com/Javeria-Batool-77/upcomes_tv_app",
    backendUrl: "https://github.com/Javeria-Batool-77/upcomes_tv_backend",
    category: "mobile",
  },
  {
    title: "Chatty — Real-Time Chat App",
    description:
      "Flutter and Firebase messaging app with Google sign-in, photo sharing, read receipts and online status",
    fullDescription:
      "A real-time one-to-one messaging app built with Flutter for a Mobile Application Development course. Users sign in with Google, add contacts by email, and chat with text, emojis and photos from the gallery or camera. It supports editing and deleting sent messages, read receipts, online status and last-seen, chat search, saving received images, and profile management, backed by Firebase Authentication, Cloud Firestore and Cloud Storage.",
    techStack: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Google Sign-In"],
    githubUrl: "https://github.com/Javeria-Batool-77/chatty_mobile_app",
    category: "mobile",
  },
  {
    title: "Currency Exchange App",
    description:
      "Cross-platform Flutter converter using live exchange rates, with USD-to-any and any-to-any conversion",
    fullDescription:
      "A cross-platform Flutter app that converts amounts between currencies using live rates from the Open Exchange Rates API. It offers a USD-to-any converter and an any-to-any converter that routes through USD, fetches the rates and the full currency list at runtime, and navigates through a drawer menu. Android, iOS, web, Windows, macOS and Linux targets are all included.",
    techStack: ["Flutter", "Dart", "REST API", "Open Exchange Rates"],
    githubUrl: "https://github.com/Javeria-Batool-77/currency_exchange_project",
    category: "mobile",
  },
  {
    title: "Multilingual Porter/Snowball Stemmer",
    description:
      "Python NLP tool that stems word lists in English, Spanish, French and German",
    fullDescription:
      "A small Python NLP tool that reduces words to their root form — for example running to run — in English, Spanish, French and German, using NLTK's Porter stemmer for English and Snowball stemmers for the other languages. It runs from an interactive language menu or from the command line with custom input and output files, and has a pytest suite.",
    techStack: ["Python", "NLTK", "NLP", "pytest"],
    githubUrl: "https://github.com/Javeria-Batool-77/porter_stemmer",
    category: "nlp",
  },
  {
    title: "C++ Lexical Analyzer",
    description:
      "Compiler-construction project that tokenizes C++-style source code and reports each token's line and column",
    fullDescription:
      "A lexical analyzer written in C++ that reads a source file and breaks it into keywords, identifiers, numbers, string and character literals, operators and punctuators, printing each token with its line and column. It rejects malformed numbers, flags unterminated strings as invalid, skips single-line and block comments, and builds with a Makefile.",
    techStack: ["C++", "Compilers", "Makefile"],
    githubUrl: "https://github.com/Javeria-Batool-77/lexical_analyzer",
    category: "systems",
  },
]
