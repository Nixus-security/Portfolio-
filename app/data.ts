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
    description: "Repère des prospects sur Reddit et Twitter : un LLM note l'intention d'achat de chaque message.",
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
    title: "Skillforge",
    subtitle: "Environnement fermé pour agents de code",
    description:
      "Une application de bureau qui ouvre un agent de code dans un environnement fermé : seuls les skills et les outils du mod choisi y sont chargés. Une boutique web de skills l'accompagne.",
    points: [
      "Skills, hooks et serveurs MCP globaux tenus à l'écart (testé avec Claude Code)",
      "L'application ne voit ni identifiant ni clé",
      "Cœur en Rust, boutique en Next.js avec paiement Stripe",
    ],
    stack: ["Rust", "Next.js", "TypeScript", "MCP"],
    github: "https://github.com/Nixus-security/skillforge-releases",
  },
  {
    title: "Cavemax",
    subtitle: "Économie de tokens, open source",
    description:
      "Un skill qui raccourcit les réponses des agents de code pour consommer moins de tokens, sans toucher à ce qui compte : code, chemins, messages d'erreur et avertissements de sécurité.",
    points: [
      "Claude Code, Cursor, Gemini CLI et Codex",
      "Cinq niveaux de compression",
      "Scripts Node.js sans dépendance, licence MIT",
    ],
    stack: ["Node.js", "Skills", "Hooks"],
    github: "https://github.com/Nixus-security/Cavemax-Skills",
  },
  {
    title: "AlgoTrad",
    subtitle: "Trading algorithmique",
    description:
      "Une stratégie se teste sur 5 années de données (2021 à 2025) avant d'engager de l'argent. De la collecte au tableau de bord et aux alertes, tout est modulaire.",
    points: [
      "Backtesting sur small/mid caps et crypto",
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
      "Protège un poste de travail face à un inconnu. Jusqu'à 5 visages détectés en temps réel, reconnaissance sur un thread séparé et suivi des positions.",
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
    title: "Une IA qui tourne chez vous",
    text: "J'installe un modèle open source sur vos machines, entreprise ou particulier. 0 € par requête, aucun abonnement, et vos documents ne partent chez aucun fournisseur d'IA.",
  },
  {
    title: "Un modèle entraîné pour votre tâche",
    text: "Je l'entraîne sur vos exemples pour une tâche précise, puis je mesure ses scores sur des données qu'il n'a jamais vues. Le modèle vous appartient.",
  },
  {
    title: "Un agent adapté à votre équipe",
    text: "Certifié Claude Code, je configure skills, hooks, sous-agents et serveurs MCP pour que l'agent suive vos projets et vos règles.",
  },
  {
    title: "Des tâches déléguées sans perdre la main",
    text: "Je conçois des systèmes d'agents avec découpage des tâches, outils, mémoire et garde-fous. Une personne de votre équipe valide chaque action sensible.",
  },
  {
    title: "Vos failles IA trouvées et corrigées",
    text: "J'analyse votre système IA comme une surface d'attaque (injection de prompt, fuite de données, permissions des outils, secrets), puis je le durcis.",
  },
  {
    title: "Des résultats que vous pouvez vérifier",
    text: "Consignes précises, critères de réussite fixés à l'avance et boucles de vérification : vous savez ce qui a été contrôlé avant de l'utiliser.",
  },
  {
    title: "Une facture IA surveillée",
    text: "Pour limiter les tokens consommés : contexte minimal et ciblé, sous-agents pour les recherches longues, sorties compressées.",
  },
];

export const rustProject = {
  title: "Entraînement jusqu'à ×120 plus rapide en Rust",
  github: "https://github.com/Nixus-security/Machine-learning",
  intro:
    "Ce que je peux vous apporter : un calcul plus rapide à résultat égal. Sur trois modèles qui prédisent le prix d'une voiture, ma version Rust (sans dépendance) s'entraîne 4 à 120 fois plus vite que ma version Python (NumPy). Mêmes données, mêmes hyperparamètres, prédictions identiques.",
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
