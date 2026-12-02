export const profile = {
  name: "Anthony Nagul",
  firstName: "Anthony",
  lastName: "Nagul",
  role: "Stage en cybersécurité appliquée à l'IA",
  school: "B2 Cybersécurité & Informatique · Ynov Lyon",
  location: "Lyon · mobile dans toute la France",
  email: "anthonynagul9@gmail.com",
  phone: "06 67 69 09 72",
  permis: "Permis B",
  github: "https://github.com/Nixus-security",
  linkedin: "https://www.linkedin.com/in/anthony-n-167767285/",
  cv: "/CV.pdf",
  availability: "Stage de 5 semaines · juillet 2027 ou fractionné (ex. 2 + 3 semaines)",
  bio: "Étudiant en B2 Cybersécurité & Informatique à Ynov Campus Lyon. Je conçois des systèmes agentiques, je sécurise des modèles et des systèmes IA, et je code du machine learning jusqu'en Rust. Je cherche un stage en cybersécurité appliquée à l'IA, partout en France.",
};

export const otherProjects = [
  {
    title: "Netscan",
    description: "Scanner réseau s'appuyant sur Nmap et Wireshark.",
    stack: ["Nmap", "Wireshark"],
    github: "https://github.com/Nixus-security",
  },
  {
    title: "Forum en Go",
    description: "Forum web développé en Go (projet Ynov Campus Lyon).",
    stack: ["Go", "SQLite"],
    github: "https://github.com/Nixus-security",
  },
  {
    title: "Chat en Python",
    description: "Application de chat en Python (projet Ynov Campus Lyon).",
    stack: ["Python"],
    github: "https://github.com/Nixus-security",
  },
  {
    title: "GnawLead",
    description: "Scraping Reddit et Twitter, puis scoring de l'intention d'achat par LLM.",
    stack: ["LLM", "Playwright", "Docker"],
    github: "https://github.com/Nixus-security/ScrapLead",
  },
];

export type AIProject = {
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  stack: string[];
  github: string;
};

export const aiProjects: AIProject[] = [
  {
    title: "AlgoTrad",
    subtitle: "Trading algorithmique",
    description:
      "Architecture modulaire : collecte de données, features, modèles ML, stratégies, backtesting, alertes et tableau de bord.",
    points: [
      "Backtesting 2021-2025 sur small/mid caps et crypto",
      "API Alpaca & Interactive Brokers",
      "Déploiement serveur automatisé (systemd)",
    ],
    stack: ["Python", "ML", "Backtesting", "systemd"],
    github: "https://github.com/Nixus-security/AlgoTrad",
  },
  {
    title: "Reconnaissance faciale",
    subtitle: "Verrouillage de sécurité",
    description:
      "Détection de visages en temps réel (jusqu'à 5), reconnaissance en arrière-plan sur un thread séparé et suivi pour lisser les positions.",
    points: [
      "Verrouille le poste si un inconnu est détecté pendant une activité",
      "Déverrouillage par visage autorisé ou mot de passe",
      "Intégration de modèles pré-entraînés",
    ],
    stack: ["Python", "OpenCV", "MediaPipe", "dlib"],
    github: "https://github.com/Nixus-security/reco-facial-detection",
  },
];

export const skills = {
  tech: [
    { name: "Claude Code (certifié), MCP", level: "IA" },
    { name: "Systèmes agentiques", level: "IA" },
    { name: "Sécurité des modèles et systèmes IA", level: "Sécurité" },
    { name: "Optimisation des tokens", level: "IA" },
    { name: "Python, Rust, Go", level: "Langages" },
    { name: "FastAPI, React, MySQL", level: "Stack" },
    { name: "Next.js, TypeScript", level: "Web" },
    { name: "Machine learning appliqué", level: "IA" },
    { name: "OpenCV, MediaPipe, dlib", level: "Vision" },
    { name: "Backtesting, API de courtiers", level: "Finance" },
    { name: "Nmap, Wireshark", level: "Réseau" },
    { name: "Authentification biométrique", level: "Sécurité" },
    { name: "Git, Linux, Docker, systemd", level: "Ops" },
  ],
  soft: ["Communication", "Adaptabilité", "Relation client", "Autonomie", "Curiosité"],
  languages: [
    { name: "Français", level: "Natif" },
    { name: "Russe", level: "Courant (C1)" },
    { name: "Anglais", level: "B2" },
  ],
};

export const experiences = [
  {
    role: "Serveur & Barman",
    place: "Pasino Grand (Partouche)",
    period: "2025 · 1 mois",
    points: ["Service en salle", "Gestion du bar", "Encaissement"],
  },
  {
    role: "Agent d'accueil",
    place: "Basic-Fit",
    period: "2024 · 2 mois",
    points: ["Accueil des membres", "Gestion du club", "Sécurité"],
  },
  {
    role: "Vendeur",
    place: "Armand Thiéry / Micromania",
    period: "2022 à 2023 · 5 mois",
    points: ["Conseil client", "Ventes additionnelles", "Mise en rayon"],
  },
];

export const education = [
  {
    title: "Bachelor 2 Cybersécurité & Informatique",
    place: "Ynov Campus Lyon",
    period: "2026 à 2027",
  },
  {
    title: "Bachelor 1 Cybersécurité",
    place: "Ynov Campus Lyon",
    period: "2025 à 2026",
  },
  {
    title: "Bac Pro Métiers du commerce et de la vente",
    place: "Lycée Carrel",
    period: "2021 à 2024",
  },
];

export const aiExpertise = [
  {
    title: "Claude Code, niveau expert",
    text: "Certifié Claude Code. Je configure skills, hooks, sous-agents et serveurs MCP pour adapter l'agent à chaque projet et à chaque équipe.",
  },
  {
    title: "Harnais et systèmes agentiques",
    text: "Je conçois des systèmes d'agents pour un usage personnel comme pour l'entreprise : découpage des tâches, outils, mémoire, garde-fous et validation humaine sur les actions sensibles.",
  },
  {
    title: "Sécurité des modèles et des systèmes IA",
    text: "Injection de prompt, fuite de données, permissions des outils, gestion des secrets. J'analyse un système IA comme une surface d'attaque, puis je le durcis.",
  },
  {
    title: "Des résultats de qualité, à chaque fois",
    text: "Consignes précises, contexte choisi, critères de réussite explicites et boucles de vérification. La qualité se prépare avant la génération.",
  },
  {
    title: "Optimisation des tokens",
    text: "Contexte minimal et ciblé, sous-agents pour les recherches longues, sorties compressées. Le même résultat pour une fraction du coût.",
  },
  {
    title: "Des modèles pour des tâches précises",
    text: "Je comprends comment un modèle apprend, et je choisis, entraîne ou conçois celui qui répond à un besoin donné, de la régression linéaire au réseau de neurones codé à la main.",
  },
];

export const rustProject = {
  title: "Machine learning : Python vs Rust",
  github: "https://github.com/Nixus-security/Machine-learning",
  intro:
    "Trois modèles codés from scratch en Python (NumPy) et en Rust (bibliothèque standard, aucune dépendance), comparés sur le même problème : prédire le prix d'une voiture. Mêmes données, même initialisation, mêmes hyperparamètres, prédictions identiques. Seul le temps de calcul change.",
  benchmarks: [
    { model: "Régression linéaire", python: 66, rust: 6.5, speedup: "×8 à ×13", r2: "0,634" },
    { model: "Descente de gradient stochastique", python: 74, rust: 0.6, speedup: "×120", r2: "0,607" },
    { model: "Réseau de neurones (MLP)", python: 165, rust: 40, speedup: "×4", r2: "0,831" },
  ],
  note: "Temps d'entraînement médian sur 5 exécutions, VM cloud 4 vCPU. Valeurs Rust et MLP au milieu des plages mesurées.",
  techniques: [
    "Compilation native avec instructions SIMD (AVX2 / AVX-512).",
    "Données stockées par colonne : 8 exemples traités en une instruction.",
    "Noyaux à tuiles et zéro allocation dans la boucle d'entraînement.",
    "MLP multithreadé, une seule barrière par epoch.",
  ],
  extras: "Tableau de bord comparatif, réseau de neurones en 3D rejoué au fil de l'entraînement et duel en direct Python contre Rust.",
};
