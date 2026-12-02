// Une scène 3D (exportée de Blender, assets/blender/portfolio-3d.blend) par intermède de scroll.
export type SceneDef = {
  id: string;
  model: string;
  index: string;
  label: string;
  title: string;
  topics: string[];
  /** largeur utile du modèle (unités 3D), pour le cadrer sur les écrans étroits */
  width?: number;
};

export const scenes: SceneDef[] = [
  {
    id: "agents",
    model: "/models/duo.glb",
    index: "01",
    label: "Expertise IA",
    title: "Claude Code et Codex se disputent. Moi, je les fais travailler ensemble.",
    topics: ["Claude Code", "Codex", "Systèmes agentiques", "Sécurité IA", "Économie de tokens", "Modèles sur mesure"],
  },
  {
    id: "gears",
    model: "/models/mlp.glb",
    width: 4.8,
    index: "02",
    label: "Projet phare",
    title: "Un réseau de neurones codé à la main, 120 fois plus vite en Rust.",
    topics: ["Réseau de neurones", "From scratch", "SIMD", "Multithreading", "×120"],
  },
  {
    id: "candles",
    model: "/models/cnn.glb",
    width: 5.0,
    index: "03",
    label: "Projets ML / IA",
    title: "Des réseaux qui voient, d'autres qui tradent.",
    topics: ["Vision par ordinateur", "Reconnaissance faciale", "AlgoTrad", "Backtesting", "OpenCV"],
  },
  {
    id: "radar",
    model: "/models/radar.glb",
    index: "04",
    label: "Autres projets",
    title: "Réseau, LLM et projets d'école.",
    topics: ["Netscan", "Nmap", "Wireshark", "GnawLead", "Go", "Python"],
  },
  {
    id: "stack",
    model: "/models/chip.glb",
    index: "05",
    label: "Compétences",
    title: "Du silicium à l'agent, toute la pile.",
    topics: ["Rust", "Python", "MCP", "Docker", "Linux", "Next.js"],
  },
  {
    id: "stairs",
    model: "/models/stairs.glb",
    index: "06",
    label: "Parcours",
    title: "Du commerce à la cybersécurité, marche après marche.",
    topics: ["Bac Pro vente", "Bachelor 1", "Bachelor 2", "Stage 2027"],
  },
  {
    id: "plane",
    model: "/models/plane.glb",
    index: "07",
    label: "Contact",
    title: "Une feuille, un pli, et votre message part.",
    topics: ["E-mail", "LinkedIn", "GitHub", "Lyon"],
  },
];
