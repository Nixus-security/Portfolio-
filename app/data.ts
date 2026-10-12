export const profile = {
  name: "Anthony Nagul",
  firstName: "Anthony",
  lastName: "Nagul",
  role: "Étudiant en Cybersécurité",
  tagline: "Cybersécurité · IA & Machine Learning",
  location: "Sainte-Foy-lès-Lyon, 69110",
  email: "anthonynag08@gmail.com",
  phone: "06 67 69 09 72",
  permis: "Permis B",
  github: "https://github.com/Nixus-security",
  linkedin: "https://www.linkedin.com/in/anthony-nagul-167767285/",
  cv: "/CV.pdf",
  bio: "Étudiant en Bachelor Cybersécurité à Ynov Campus Lyon, je recherche un stage en cybersécurité. Passionné d'IA, je conçois des modèles de machine learning (LSTM, XGBoost, FinBERT), des pipelines pilotés par LLM et des outils de vision par ordinateur. À l'aise aussi bien en développement web que dans la relation client, j'ai acquis une expérience variée dans la vente, l'accueil et le service — ce qui me permet de m'adapter rapidement à tout type de poste.",
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  image: string;
  accent: string;
  github?: string;
  live?: string;
  featured: boolean;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "brasserie-le-ste-foy",
    title: "Brasserie Le Ste Foy",
    subtitle: "Site vitrine",
    description:
      "Site vitrine d'une brasserie lyonnaise, avec réservation en ligne et carte interactive.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/brasserie.png",
    accent: "#d12631",
    github: "https://github.com/Nixus-security/Brasserie-Le-Ste-Foy",
    featured: true,
    year: "2025",
  },
  {
    slug: "klt",
    title: "KLT — Keep Leveling Today",
    subtitle: "E-commerce",
    description:
      "Plateforme de programmes sport et nutrition, avec espace compte et paiement intégré.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/projects/klt.png",
    accent: "#e11d2a",
    featured: true,
    year: "2025",
  },
];

export const otherProjects = [
  {
    title: "Fiscali",
    description: "Calculs fiscaux en ligne.",
    stack: ["HTML", "CSS", "JS"],
    github: "https://github.com/Nixus-security",
  },
  {
    title: "Local-Chat",
    description: "Chat local en temps réel.",
    stack: ["Python"],
    github: "https://github.com/Nixus-security",
  },
  {
    title: "forum-fitnation",
    description: "Forum fitness (projet Ynov).",
    stack: ["Go", "SQLite"],
    github: "https://github.com/Nixus-security",
  },
];

export type AIProject = {
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  github: string;
};

export const aiProjects: AIProject[] = [
  {
    title: "AlgoTrad",
    subtitle: "Trading algorithmique",
    description: "Signaux de trading issus d'un LSTM, d'un ensemble XGBoost et d'une analyse de sentiment FinBERT.",
    stack: ["TensorFlow", "XGBoost", "FinBERT"],
    github: "https://github.com/Nixus-security/AlgoTrad",
  },
  {
    title: "GnawLead",
    subtitle: "Pipeline LLM",
    description: "Scraping Reddit et Twitter, puis scoring de l'intention d'achat par LLM.",
    stack: ["LLM", "Playwright", "Docker"],
    github: "https://github.com/Nixus-security/ScrapLead",
  },
  {
    title: "Face Lock",
    subtitle: "Vision par ordinateur",
    description: "Reconnaissance faciale en temps réel qui verrouille le poste face à un inconnu.",
    stack: ["OpenCV", "MediaPipe", "dlib"],
    github: "https://github.com/Nixus-security/reco-facial-detection",
  },
];

export const skills = {
  tech: [
    { name: "HTML / CSS / JS", level: "Avancé" },
    { name: "Next.js & TypeScript", level: "Avancé" },
    { name: "Python", level: "Intermédiaire" },
    { name: "Go", level: "Intermédiaire" },
    { name: "Burp Suite", level: "Sécurité offensive" },
    { name: "Git & Linux", level: "Quotidien" },
    { name: "Machine Learning", level: "Avancé" },
    { name: "Deep Learning & NLP", level: "Intermédiaire" },
    { name: "Vision par ordinateur", level: "Intermédiaire" },
    { name: "LLM & Agents IA", level: "Avancé" },
  ],
  soft: ["Communication", "Adaptabilité", "Relation client", "Innovation", "Autonomie"],
  languages: [
    { name: "Français", level: "Natif" },
    { name: "Russe", level: "Courant" },
    { name: "Anglais", level: "Intermédiaire" },
  ],
};

export const experiences = [
  {
    role: "Serveur & Barman",
    place: "Pasino Grand — Partouche",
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
    period: "2022 – 2023 · 5 mois",
    points: ["Conseil client", "Ventes additionnelles", "Mise en rayon"],
  },
];

export const education = [
  {
    title: "Bachelor 1 — Cybersécurité",
    place: "Ynov Campus Lyon",
    period: "2025 – 2026",
  },
  {
    title: "Bac Pro Commerce & Vente",
    place: "Lycée Carrel",
    period: "2020 – 2023",
  },
];
