// Single source of truth for the portfolio content (derived from the CV).
// Edit this file to update the site — no need to touch the components.

export const PROFILE = {
  name: "Mariem Rebhi",
  title: "ICT Engineer · AI for Telecom & Networks · Agentic AI",
  email: "mariem.rebhi@etudiant-enit.utm.tn",
  phone: "+216 52 246 138",
  location: "Ariana, Tunisia",
  // TODO: paste your public profile URLs (leave "" to hide the link)
  linkedin: "https://www.linkedin.com/in/mariem-rebhi-482913250/",
  github: "https://github.com/rebhimariem27-tech",
  cv: "/Rebhi_Mariem_CV.pdf",
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
export const HERO_TAGLINE =
  "ict engineer building agentic ai and intelligent systems for 5g/6g telecom & networks";

export const ABOUT_TEXT =
  "I'm an ICT engineering student at ENIT, passionate about where telecommunications meets artificial intelligence. I'm pursuing a Research Master's in Communication Systems, exploring 5G/6G and intelligent networks, while building AI systems that make those networks smarter, safer and easier to operate. I love turning ideas into working projects and sharing what I learn with my community. Let's connect!";
export const STATS = [
  { value: "5G / 6G", label: "Telecom research · SYSCOM" },
  { value: "Agentic AI", label: "Multi-agent systems & RAG" },
  { value: "Networks", label: "Huawei · Cisco CCNA" },
  { value: "ML & RL", label: "Deep learning & explainability" },
];

export const MARQUEE_ROWS: string[][] = [
  [
    "5G / 6G",
    "LangGraph",
    "Multimodal RAG",
    "Qdrant",
    "Reinforcement Learning",
    "Huawei VRP",
    "PyTorch",
    "MCP",
    "Agent-to-Agent",
    "Netmiko",
    "eNSP",
    "FastAPI",
  ],
  [
    "EM Exposure & SAR",
    "PSO · AHP · Pareto",
    "Keysight ADS",
    "Computer Vision",
    "LightGBM · SHAP",
    "Next.js",
    "Docker",
    "AWS",
    "Cisco CCNA",
    "DevSecOps",
    "Transformers",
    "TensorFlow",
  ],
];

export const SKILLS = [
  {
    number: "01",
    name: "AI for Telecom & 5G/6G",
    description:
      "Electromagnetic exposure and SAR modelling, ULA antenna arrays, multi-objective optimization (PSO, AHP, Pareto) and EM validation with Keysight ADS.",
  },
  {
    number: "02",
    name: "Agentic & Multimodal RAG",
    description:
      "Multi-agent workflows with LangGraph, MCP and agent-to-agent; hybrid retrieval with Qdrant, dense embeddings, BM25 and RRF fusion over text, tables and diagrams.",
  },
  {
    number: "03",
    name: "Network Automation & Security",
    description:
      "Huawei VRP and eNSP, Netmiko over SSH/Telnet, CCNA-level routing & switching, RL-based intrusion detection, cryptography and DevSecOps practices.",
  },
  {
    number: "04",
    name: "Machine Learning & Deep Learning",
    description:
      "PyTorch and TensorFlow, reinforcement learning (MC, TD, Q-Learning, DQN),Yamnet,RNNs, Transformers, LightGBM with SHAP explainability, drift detection and EEG signal processing.",
  },
  {
    number: "05",
    name: "Computer Vision & Biometrics",
    description:
      "Real-time pipelines with OpenCV, Dlib and ResNet embeddings: face recognition, head-pose estimation, liveness detection and secure multi-factor authentication.",
  },
  {
    number: "06",
    name: "Full-Stack, Cloud & DevOps",
    description:
      "FastAPI, Next.js, React and TypeScript dashboards; Docker, AWS, Azure and Linux; deployments on Huawei ModelArts; Python, C/C++, C#/.NET.",
  },
];
export interface TimelineEntry {
  period: string;
  title: string;
  place?: string;
  detail?: string;
  bullets?: string[];
  current?: boolean; // met l'entrée en avant
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}
export interface Project {
  number: string;
  name: string;
  category: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metric?: { value: string; label: string };
  href?: string; // GitHub / demo link — shown only when provided
  video?: string;
  poster?: string;
}

export const PROJECTS: Project[] = [
  {
    number: "01",
    name: "NetRAG — Multi-Agent Network Auditor",
    category: "Huawei Technologies · Internship",
    period: "Jun – Aug 2026",
    summary:
      "Three AI agents, one mission: audit a network in minutes, not hours. NetRAG cross-checks Huawei technical documentation against the real state of the devices, detects configuration discrepancies and generates the corrective VRP commands.",
    highlights: [
      "Multi-agent pipeline on LangGraph: the Architect plans the search, the Documentalist retrieves documentation and collects live device data, the Validator checks compliance.",
      "Multimodal ingestion of vendor PDFs (text, tables, CLI and network diagrams via Qwen) indexed in Qdrant with hybrid dense + BM25 retrieval and RRF fusion, with source and page traceability.",
      "Deterministic checks run before the final answer, so every reported discrepancy (VLAN misassignment, non-conformity) traces back to an explicit observation.",
      "Netmiko over SSH/Telnet with a VRP output parser, plus LLM and network fallbacks (alternative models, offline file mode) for graceful degradation.",
      "Semi-automated remediation: VRP script generation and deployment from a FastAPI backend and a Next.js NOC dashboard, deployed on Huawei ModelArts.",
    ],
    stack: [
      "LangGraph",
      "Multimodal RAG",
      "Qwen",
      "Qdrant",
      "BM25 + RRF",
      "FastAPI",
      "Next.js",
      "Netmiko",
      "Huawei VRP",
      "eNSP",
      "Docker",
      "GROQ",
    ],
    video: "https://ik.imagekit.io/mariem/portfolio-videos/Demo_NetRAG.mp4",
    poster: "/videos/netrag-poster.jpg",
    href: "https://github.com/rebhimariem27-tech/NetRAG",
  },
  {
    number: "02",
    name: "RF Exposure Optimizer — Safer 5G/6G, by Design",
    category: "Electromagnetic Exposure Optimization",
    period: "2026",
    summary:
      "How do you keep 5G/6G networks fast and efficient while staying safe for the human body? This interactive web app models a ULA antenna array and a multilayer human-head, then finds the radio configuration that best balances exposure, performance, energy and cost.",
    highlights: [
      "Physical modelling: electric field, SAR, temperature rise and membrane potential computed on a multilayer head-tissue model.",
      "Six-indicator multi-objective optimization (exposure safety, network performance, energy, cost) with Particle Swarm Optimization, AHP weighting, Pareto analysis and sensitivity study.",
      "Electromagnetic results validated with Keysight ADS.",
      "FastAPI/Pydantic backend and an interactive Next.js dashboard to compare radio configurations and visualize radiation patterns.",
    ],
    stack: [
      "Python",
      "NumPy/SciPy",
      "PSO",
      "AHP",
      "Pareto",
      "Keysight ADS",
      "FastAPI",
      "Next.js",
      "TypeScript",
    ],
    href: "https://github.com/rebhimariem27-tech/RF-Exposure-Optimizer",
    video: "https://ik.imagekit.io/mariem/portfolio-videos/Demo_RF_Optimizer%20(1).mp4",
    poster: "videos/Demo_RF_Optimizer_poster.jpg",
  },
  {
    number: "03",
    name: "Intrusion Detection Agent — RL That Responds, Not Just Alerts",
    category: "Reinforcement Learning · Cyber-Defense",
    period: "Sep 2026 · Academic",
    summary:
      "An autonomous agent that learns how to respond to network threats, not just detect them. It chooses graded actions (monitor, inspect, block the flow, isolate the host, restore) by weighing risk, service availability, cost and collateral damage, and it adapts its answer to how critical each asset is.",
    highlights: [
      "Custom MDP simulator with asset-criticality-aware states and safety guardrails enforced independently of the reward (e.g. host isolation forbidden on critical assets).",
      "Reward design audited component by component (security, availability, cost, damage): 45 weight configurations compared with metrics external to the reward.",
      "Optimal policy computed with Value Iteration, used as ground truth to measure the regret of tabular Q-learning over 18 hyperparameter settings and 5 seeds.",
      "Monte-Carlo, SARSA, Expected SARSA and Q-learning compared on the same MDP: TD methods estimate Q with an error of 0.2–0.3 versus 1.6 for Monte-Carlo.",
    ],
    stack: [
      "Python",
      "Reinforcement Learning",
      "Q-learning",
      "Value Iteration",
      "Monte-Carlo",
      "Reward Design",
      "Google Colab",
    ],
    href: "https://github.com/rebhimariem27-tech/Intrusion-Detection-Agent-RL",
  },
  {
    number: "04",
    name: "FinPredict — Explainable Credit-Risk Assistant",
    category: "Explainable ML · MLOps",
    period: "2026",
    summary:
      "A full-stack credit-risk assistant that turns a loan application into a calibrated default probability, a plain-language explanation and an auditable trail, while the final decision always stays with a human analyst.",
    highlights: [
      "Calibrated LightGBM (sigmoid) trained on 32.4K loan records, with derived features recomputed server-side to avoid training-serving skew.",
      "SHAP explanations grouped into business factors, showing what pushes the default probability up or down.",
      "The model's recommendation is stored separately from the analyst's decision (approved, rejected, manual review) in Azure SQL, so model–human gaps can be measured.",
      "Monitoring dashboard with drift detection (PSI/KS), data-quality checks and fairness signals (4/5 rule).",
      "Secured API: hashed API keys, rate limiting and strict Pydantic validation, with the key never exposed to the browser.",
    ],
    stack: [
      "Python",
      "LightGBM",
      "SHAP",
      "scikit-learn",
      "FastAPI",
      "Pydantic",
      "Next.js",
      "TypeScript",
      "Azure SQL",
      "Azure App Service",
      "pytest",
    ],
    video:
      "https://ik.imagekit.io/mariem/portfolio-videos/DEMO_FinPridict%20(online-video-cutter.com)%20(1).mp4",
    href: "https://github.com/rebhimariem27-tech/Pr-diction-de-Pr-ts",
  },
  {
    number: "05",
    name: "AI-Powered Facial Authentication & Secure Cloud Access",
    category: "Computer Vision · AWS · Security",
    period: "Oct 2025 – May 2026",
    summary:
      "Designed and developed a hybrid authentication system combining AI-based facial recognition, dynamic liveness detection, cryptography, and AWS cloud services to secure access to sensitive cloud data.",
    highlights: [
      "Developed a real-time facial recognition pipeline using OpenCV, Dlib, ResNet-v1 and KNN for facial identification and biometric feature extraction.",
      "Implemented AI-based liveness detection through randomized head-rotation challenges (Yaw, Pitch, Roll) to prevent photo and video spoofing attacks.",
      "Integrated 3D head-pose estimation using facial landmarks and the Perspective-n-Point (PnP) algorithm.",
      "Implemented a multi-factor authentication (MFA) mechanism combining facial biometrics with QR-code-based mobile verification and temporary Trust Codes.",
      "Applied double-layer AES-256 encryption and HMAC-SHA512 to ensure data confidentiality and integrity.",
      "Designed a hybrid client-cloud architecture using AWS S3, DynamoDB, Lambda and API Gateway.",
      "Automated cloud infrastructure provisioning using Terraform (Infrastructure as Code).",
      "Integrated security logging and monitoring using AWS CloudWatch.",
    ],
    stack: ["OpenCV", "Dlib", "ResNet", "AWS", "PyQt6", "Cryptography"],
    href: "https://github.com/rebhimariem27-tech/Multi-Factor-Authentication-Based-on-Facial-Rotation-for-Secure-Cloud-Data-Access",
    video: "https://ik.imagekit.io/mariem/portfolio-videos/Demo_PFA2.mp4?tr=f-mp4,vc-h264,ac-aac",
  },
  {
    number: "06",
    name: "Epileptic Seizure Prediction (CSeg-ESP-1)",
    category: "Deep Learning · EEG Signal Processing",
    period: "2026 · Academic",
    summary:
      "Seizure prediction and detection on the CHB-MIT EEG database with CSeg-ESP-1, a hybrid 1D-CNN + SegFormer (MiT-B0) model.",
    highlights: [
      "Built an end-to-end EEG processing and deep learning pipeline using the CHB-MIT dataset, covering exploration, preprocessing, feature extraction and model evaluation.",
      "Reproduced and extended the CSeg-ESP-1 architecture by combining a 1D CNN with a pre-trained SegFormer MiT-B0 Vision Transformer and dual prediction/detection heads.",
      "Achieved 0.99 seizure detection AUC with patient-specific training and 0.89 on unseen patients; predicted 33 out of 43 test seizures with an average 15.4-minute warning time.",
      "Implemented a rigorous evaluation framework across 17 patients, with chronological data splitting, leakage checks and statistical comparison against random prediction.",
      "Full workflow documented in five notebooks: raw EEG exploration, preprocessing, feature analysis, single-patient and multi-patient studies.",
      "Course project for Signal Processing for Data Science at ENIT, co-authored with a teammate.",
    ],
    stack: ["PyTorch", "EEG", "CHB-MIT", "SegFormer", "Kaggle"],
    href: "https://pdfbros.com/s/ansuxnd",
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    period: "2026 – 2027",
    title: "Research Master's in Communication Systems (SYSCOM)",
    place: "ENIT · Tunis",
    detail: "5G/6G, IoT, intelligent networks, AI for telecommunications.",
    current: true,
  },
  {
    period: "2024 – 2027",
    title: "Engineering Degree in Telecommunications / ICT — DSIC",
    place: "ENIT · Tunis",
    detail: "Data Science for Intelligent Communications.",
    current: true,
  },
  {
    period: "2022 – 2024",
    title: "Preparatory Classes for Engineering Studies",
    place: "IPEIT · Tunis",
    detail: "Ranked 128 / 1237 nationwide.",
  },
  {
    period: "2021 – 2022",
    title: "Baccalaureate — Experimental Sciences",
    place: "HHAW High School · Tunisia",
    detail: "Very Good Honors.",
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    period: "Nov – Dec 2026",
    title: "AI &  Signal traitement Intern",
    place: "dB.Sense · Tunis",
    current: true,
  },
  {
    period: "Jun – Aug 2026",
    title: "AI & Networks Intern",
    place: "Huawei Technologies · Tunis",
    bullets: [
      "Built NetRAG, a 3-agent network auditing assistant (LangGraph) that cut diagnosis time from hours to under 10 minutes.",
      "Designed a hybrid multimodal RAG pipeline (Qdrant, BM25, RRF) over technical PDFs, diagrams and CLI docs.",
      "Automated live VRP data collection and config deployment with Netmiko on eNSP; deployed on Huawei ModelArts.",
    ],
  },
  {
    period: "Jul – Aug 2025",
    title: "Observation Intern",
    place: "Zitouna Bank · Tunis",
    detail:
      "Discovered banking service processes and customer interactions in a professional environment.",
  },
];

export const LEADERSHIP: TimelineEntry[] = [
  {
    period: "2025 – 2026",
    title: "Vice President — G2FOSS ENIT",
    place: "100+ students",
    detail: "Led open-source initiatives, workshops, hackathons and technical events.",
  },
  {
    period: "2024 – 2026",
    title: "Senior Member — IEEE ENIT",
    detail: "Active member of the IEEE student branch at ENIT.",
  },
];

export const CERTIFICATIONS: Certification[] = [
  { name: "CCNA — Switching, Routing & Wireless", issuer: "Cisco", date: "06/2026" },
  { name: "CCNA — Introduction to Networks", issuer: "Cisco", date: "01/2026" },
  { name: "Google Cloud Skills Boost", issuer: "Google Cloud", date: "06/2025" },
  {
    name: "Hashgraph Developer Certification",
    issuer: "The Hashgraph Association",
    date: "06/2025",
  },
];
export const LANGUAGES = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Fluent" },
  { name: "English", level: "Fluent" },
  { name: "German", level: "Basic" },
  { name: "Japanese", level: "Basic" },
];
export const UI = {
  aboutTitle: "About me",
  skillsTitle: "Skills",
  projectsTitle: "Projects",
  journeyTitle: "Journey",
  experience: "Experience",
  leadership: "Leadership",
  education: "Education",
  certifications: "Certifications",
  languages: "Languages",
  current: "Current",
  contactMe: "Contact Me",
  downloadCv: "Download CV",
  viewProject: "View Project",
  talkTitle: "Let's talk",
  talkText:
    "Open to research and engineering opportunities in AI for telecommunications, agentic AI and intelligent networks.",
  emailMe: "Email Me",
};
