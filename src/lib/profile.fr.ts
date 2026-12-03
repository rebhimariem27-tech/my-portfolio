import {
  PROFILE,
  MARQUEE_ROWS,
  CERTIFICATIONS,
  PROJECTS as PROJECTS_EN,
  type Project,
  type TimelineEntry,
} from "./profile";

// Identiques dans les deux langues
export { PROFILE, MARQUEE_ROWS, CERTIFICATIONS };

export const NAV_LINKS = [
  { id: "about", label: "À propos" },
  { id: "skills", label: "Compétences" },
  { id: "projects", label: "Projets" },
  { id: "experience", label: "Parcours" },
  { id: "contact", label: "Contact" },
];

export const HERO_TAGLINE =
  "ingénieure tic spécialisée en ia agentique et systèmes intelligents pour les télécoms et réseaux 5g/6g";

export const ABOUT_TEXT =
  "Je suis étudiante ingénieure TIC à l'ENIT, passionnée par le point de rencontre entre télécommunications et intelligence artificielle. Je prépare un Mastère de Recherche en Systèmes de Communications, où j'explore la 5G/6G et les réseaux intelligents, tout en construisant des systèmes d'IA qui rendent ces réseaux plus intelligents, plus sûrs et plus faciles à exploiter. J'aime transformer les idées en projets concrets et partager ce que j'apprends avec ma communauté. Restons en contact !";

export const STATS = [
  { value: "5G / 6G", label: "Recherche télécoms · SYSCOM" },
  { value: "IA agentique", label: "Systèmes multi-agents & RAG" },
  { value: "Réseaux", label: "Huawei · Cisco CCNA" },
  { value: "ML & RL", label: "Deep learning & explicabilité" },
];

export const SKILLS = [
  {
    number: "01",
    name: "IA pour les télécoms & 5G/6G",
    description:
      "Modélisation de l'exposition électromagnétique et du DAS, réseaux d'antennes ULA, optimisation multi-objectifs (PSO, AHP, Pareto) et validation EM avec Keysight ADS.",
  },
  {
    number: "02",
    name: "RAG agentique & multimodal",
    description:
      "Workflows multi-agents avec LangGraph, MCP et agent-to-agent ; recherche hybride avec Qdrant, embeddings denses, BM25 et fusion RRF sur textes, tableaux et diagrammes.",
  },
  {
    number: "03",
    name: "Automatisation & sécurité réseau",
    description:
      "Huawei VRP et eNSP, Netmiko via SSH/Telnet, routage et commutation niveau CCNA, détection d'intrusion par RL, cryptographie et pratiques DevSecOps.",
  },
  {
    number: "04",
    name: "Machine Learning & Deep Learning",
    description:
      "PyTorch et TensorFlow, apprentissage par renforcement (MC, TD, Q-Learning, DQN),Yamnet,RNNs, Transformers, LightGBM avec explicabilité SHAP, détection de dérive et traitement du signal EEG.",
  },
  {
    number: "05",
    name: "Vision par ordinateur & biométrie",
    description:
      "Pipelines temps réel avec OpenCV, Dlib et embeddings ResNet : reconnaissance faciale, estimation de pose de la tête, détection de vivacité et authentification multi-facteurs sécurisée.",
  },
  {
    number: "06",
    name: "Full-stack, cloud & DevOps",
    description:
      "Tableaux de bord FastAPI, Next.js, React et TypeScript ; Docker, AWS, Azure et Linux ; déploiement sur Huawei ModelArts ; Python, C/C++, C#/.NET.",
  },
];

// Seuls les textes changent ; stack, métriques, vidéos et liens viennent de la version EN.
const PROJECT_TEXT: Record<string, Partial<Project>> = {
  "01": {
    name: "NetRAG — Auditeur réseau multi-agents",
    category: "Huawei Technologies · Projet de stage",
    period: "Juin – août 2026",
    summary:
      "Trois agents IA, une mission : auditer un réseau en minutes, pas en heures. NetRAG confronte la documentation technique Huawei à l'état réel des équipements, détecte les écarts de configuration et génère les commandes VRP correctives.",
    highlights: [
      "Pipeline multi-agents sur LangGraph : l'Architecte planifie la recherche, le Documentaliste récupère la documentation et collecte les données des équipements, le Validateur vérifie la conformité.",
      "Ingestion multimodale de PDF constructeur (texte, tableaux, CLI et diagrammes réseau via Qwen) indexés dans Qdrant avec recherche hybride dense + BM25, fusion RRF et traçabilité source/page.",
      "Des contrôles déterministes précèdent la réponse finale : chaque écart signalé (mauvaise affectation VLAN, non-conformité) remonte à une observation explicite.",
      "Netmiko via SSH/Telnet avec parseur de sorties VRP, plus des solutions de repli LLM et réseau (modèles alternatifs, mode fichiers hors ligne) pour une dégradation gracieuse.",
      "Remédiation semi-automatisée : génération et déploiement de scripts VRP depuis un backend FastAPI et un tableau de bord NOC Next.js, déployés sur Huawei ModelArts.",
    ],
  },
  "02": {
    name: "RF Exposure Optimizer — Une 5G/6G plus sûre, dès la conception",
    category: "5G/6G · Optimisation de l'exposition électromagnétique",
    period: "2026",
    summary:
      "Comment garder les réseaux 5G/6G rapides et efficaces tout en protégeant le corps humain ? Cette application web interactive modélise un réseau d'antennes ULA et une tête humaine multicouche, puis trouve la configuration radio qui équilibre au mieux exposition, performance, énergie et coût.",
    highlights: [
      "Modélisation physique : champ électrique, DAS, élévation de température et potentiel membranaire calculés sur un modèle de tissus de la tête.",
      "Optimisation multi-objectifs à six indicateurs (sécurité d'exposition, performance réseau, énergie, coût) avec PSO, pondération AHP, analyse de Pareto et étude de sensibilité.",
      "Résultats électromagnétiques validés avec Keysight ADS.",
      "Backend FastAPI/Pydantic et tableau de bord Next.js interactif pour comparer des configurations radio et visualiser les diagrammes de rayonnement.",
    ],
  },
  "03": {
    name: "Intrusion Detection Agent — Un agent RL qui répond, pas seulement alerte",
    category: "Apprentissage par renforcement · Cyberdéfense",
    period: "Sept 2026 · Académique",
    summary:
      "Un agent autonome qui apprend à répondre aux menaces réseau, et pas seulement à les détecter. Il choisit des actions graduées (surveiller, inspecter, bloquer le flux, isoler l'hôte, restaurer) en pesant risque, disponibilité du service, coût et dommages collatéraux, et adapte sa réponse à la criticité de chaque actif.",
    highlights: [
      "Simulateur MDP sur mesure avec états tenant compte de la criticité des actifs et garde-fous de sécurité indépendants de la récompense (ex. isolement d'hôte interdit sur les actifs critiques).",
      "Conception de la récompense auditée composante par composante (sécurité, disponibilité, coût, dommages) : 45 configurations de pondérations comparées avec des métriques externes à la récompense.",
      "Politique optimale calculée par Value Iteration, utilisée comme référence pour mesurer le regret du Q-learning tabulaire sur 18 réglages d'hyperparamètres et 5 graines.",
      "Monte-Carlo, SARSA, Expected SARSA et Q-learning comparés sur le même MDP : les méthodes TD estiment Q avec une erreur de 0,2 à 0,3 contre 1,6 pour Monte-Carlo.",
    ],
  },
  "04": {
    name: "FinPredict AI Pro — Un risque de crédit que l'on peut expliquer",
    category: "ML explicable · Humain dans la boucle · MLOps",
    period: "2026",
    summary:
      "Un assistant full-stack de risque de crédit qui transforme un dossier de prêt en probabilité de défaut calibrée, explication en langage clair et trace auditable, la décision finale restant toujours à l'analyste humain.",
    highlights: [
      "LightGBM calibré (sigmoid) entraîné sur 32,4 K dossiers de prêt, avec variables dérivées recalculées côté serveur pour éviter le décalage entre entraînement et production.",
      "Explications SHAP regroupées en facteurs métier, montrant ce qui fait monter ou baisser la probabilité de défaut.",
      "La recommandation du modèle est stockée séparément de la décision de l'analyste (approuvé, refusé, revue manuelle) dans Azure SQL, ce qui permet de mesurer les écarts modèle/humain.",
      "Tableau de bord de surveillance : détection de dérive (PSI/KS), qualité des données et signaux d'équité (règle des 4/5).",
      "API sécurisée : clés hachées, limitation de débit et validation Pydantic stricte, la clé n'étant jamais exposée au navigateur.",
    ],
  },
  "05": {
    name: "Authentification faciale par IA et accès sécurisé au cloud",
    category: "Vision par ordinateur · AWS · Sécurité",
    period: "Oct. 2025 – Mai 2026",
    summary:
      "Conception et développement d’un système d’authentification hybride combinant la reconnaissance faciale basée sur l’intelligence artificielle, la détection dynamique de vivacité, la cryptographie et les services cloud AWS afin de sécuriser l’accès aux données sensibles stockées dans le cloud.",
    highlights: [
      "Développement d’une chaîne de reconnaissance faciale en temps réel utilisant OpenCV, Dlib, ResNet-v1 et KNN pour l’identification des visages et l’extraction des caractéristiques biométriques.",
      "Mise en œuvre d’un mécanisme de détection de vivacité basé sur des défis aléatoires de rotation de la tête (Yaw, Pitch, Roll) afin de prévenir les attaques par usurpation à l’aide de photos ou de vidéos.",
      "Intégration de l’estimation 3D de la pose de la tête à partir des points caractéristiques du visage et de l’algorithme Perspective-n-Point (PnP).",
      "Mise en place d’un mécanisme d’authentification multifacteur (MFA) combinant la biométrie faciale, une vérification mobile par QR code et des codes de confiance temporaires.",
      "Application d’un chiffrement AES-256 à double couche et de HMAC-SHA512 pour garantir la confidentialité et l’intégrité des données.",
      "Conception d’une architecture hybride client-cloud reposant sur AWS S3, DynamoDB, Lambda et API Gateway.",
      "Automatisation du déploiement de l’infrastructure cloud à l’aide de Terraform (Infrastructure as Code).",
      "Intégration de mécanismes de journalisation et de surveillance de la sécurité avec AWS CloudWatch.",
    ],
    stack: ["OpenCV", "Dlib", "ResNet", "AWS", "PyQt6", "Cryptographie"],
  },
  "06": {
    name: "Prédiction des crises épileptiques (CSeg-ESP-1)",
    category: "Apprentissage profond · Traitement du signal EEG",
    period: "2026 · Projet académique",
    summary:
      "Développement d’un système de prédiction et de détection des crises épileptiques à partir de la base de données EEG CHB-MIT, basé sur CSeg-ESP-1, un modèle hybride combinant un CNN 1D et SegFormer (MiT-B0).",
    highlights: [
      "Développement d’une chaîne complète de traitement des signaux EEG et d’apprentissage profond à partir de la base CHB-MIT, couvrant l’exploration des données, le prétraitement, l’extraction de caractéristiques et l’évaluation du modèle.",
      "Reproduction et amélioration de l’architecture CSeg-ESP-1 en combinant un CNN 1D avec un Vision Transformer SegFormer MiT-B0 préentraîné, doté de deux têtes de prédiction et de détection.",
      "Obtention d’un AUC de 0,99 pour la détection des crises avec un entraînement spécifique à chaque patient, et de 0,89 sur des patients jamais vus pendant l’entraînement. Le modèle a anticipé 33 des 43 crises du jeu de test, avec un temps d’alerte moyen de 15,4 minutes.",
      "Mise en place d’un protocole d’évaluation rigoureux sur 17 patients, intégrant une séparation chronologique des données, des vérifications contre les fuites de données et une comparaison statistique avec une méthode de prédiction aléatoire.",
      "Documentation de l’ensemble du processus dans cinq notebooks : exploration des signaux EEG bruts, prétraitement, analyse des caractéristiques, études mono-patient et multi-patients.",
      "Projet académique réalisé dans le cadre du cours Traitement du signal pour la science des données à l’ENIT, en collaboration avec une coéquipière.",
    ],
  },
};

export const PROJECTS: Project[] = PROJECTS_EN.map((p) => ({
  ...p,
  ...PROJECT_TEXT[p.number],
}));

export const EDUCATION: TimelineEntry[] = [
  {
    period: "2026 – 2027",
    title: "Mastère de Recherche en Systèmes de Communications (SYSCOM)",
    place: "ENIT · Tunis",
    detail: "5G/6G, IoT, réseaux intelligents, IA pour les télécommunications.",
    current: true,
  },
  {
    period: "2024 – 2027",
    title: "Cycle ingénieur en Télécommunications / TIC — DSIC",
    place: "ENIT · Tunis",
    detail: "Data Science pour les Communications Intelligentes.",
    current: true,
  },
  {
    period: "2022 – 2024",
    title: "Classes préparatoires aux études d'ingénieur",
    place: "IPEIT · Tunis",
    detail: "Classée 128 / 1237 au niveau national.",
  },
  {
    period: "2021 – 2022",
    title: "Baccalauréat — Sciences expérimentales",
    place: "Lycée HHAW · Tunisie",
    detail: "Mention Très Bien.",
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    period: "Nov – Dec 2026",
    title: "Stagiaire en AI & traitement de Signal",
    place: "dB.Sense · Tunis",
    current: true,
  },
  {
    period: "Juin – août 2026",
    title: "Stagiaire IA & Réseaux",
    place: "Huawei Technologies · Tunis",
    bullets: [
      "Conception de NetRAG, un assistant d'audit réseau à 3 agents (LangGraph) qui a ramené le temps de diagnostic de plusieurs heures à moins de 10 minutes.",
      "Pipeline RAG multimodal hybride (Qdrant, BM25, RRF) sur PDF techniques, diagrammes et documentation CLI.",
      "Automatisation de la collecte de données VRP en direct et du déploiement de configurations avec Netmiko sur eNSP ; déploiement sur Huawei ModelArts.",
    ],
  },
  {
    period: "Juil – août 2025",
    title: "Stagiaire d'observation",
    place: "Zitouna Bank · Tunis",
    detail:
      "Découverte des processus des services bancaires et des interactions avec les clients en milieu professionnel.",
  },
];

export const LEADERSHIP: TimelineEntry[] = [
  {
    period: "2025 – 2026",
    title: "Vice-présidente — G2FOSS ENIT",
    place: "100+ étudiants",
    detail:
      "Pilotage d'initiatives open source, d'ateliers, de hackathons et d'événements techniques.",
  },
  {
    period: "2024 – 2026",
    title: "Membre senior — IEEE ENIT",
    detail: "Membre active de la branche étudiante IEEE de l'ENIT.",
  },
];

export const LANGUAGES = [
  { name: "Arabe", level: "Langue maternelle" },
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "Courant" },
  { name: "Allemand", level: "Notions" },
  { name: "Japonais", level: "Notions" },
];

export const UI = {
  aboutTitle: "À propos",
  skillsTitle: "Compétences",
  projectsTitle: "Projets",
  journeyTitle: "Parcours",
  experience: "Expérience",
  leadership: "Engagement",
  education: "Formation",
  certifications: "Certifications",
  languages: "Langues",
  current: "En cours",
  contactMe: "Me contacter",
  downloadCv: "Télécharger le CV",
  viewProject: "Voir le projet",
  talkTitle: "Parlons-en",
  talkText:
    "Ouverte aux opportunités de recherche et d'ingénierie en IA pour les télécommunications, IA agentique et réseaux intelligents.",
  emailMe: "M'écrire",
};
