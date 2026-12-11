'use client'

import Elias, { type EliasBook } from '@/components/ui/elias-author-hero'
import { profile } from '../data'
import { servicesVisibles } from '../services/config'

const ink = '#1c2a22'

const books: EliasBook[] = [
  {
    label: 'Projet phare',
    title: 'Python vs Rust',
    coverLines: ['Python', 'vs', 'Rust'],
    topics: ['Rust', 'ML', 'SIMD'],
    art: 'days',
    colors: { cover: '#e1e9dc', type: ink, spine: '#2f4a3a' },
    chapter: 'Machine learning',
    chapterTitle: "Jusqu'à ×120 plus rapide",
    text: "Le même résultat, plus vite : sur trois modèles codés from scratch, Rust s'entraîne 4 à 120 fois plus vite que Python."
  },
  {
    label: 'Projet ML / IA',
    title: 'AlgoTrad',
    coverLines: ['Algo', 'Trad'],
    topics: ['Python', 'ML', 'Backtesting'],
    art: 'sunrise',
    colors: { cover: '#e4eadf', type: ink, spine: '#2f4a3a' },
    chapter: 'Projet ML / IA',
    chapterTitle: 'Trading algorithmique',
    text: 'Tester une stratégie sur 2021-2025 avant de risquer un euro. Connecté aux API Alpaca et Interactive Brokers, déployé avec systemd.'
  },
  {
    label: 'Projet ML / IA',
    title: 'Reconnaissance faciale',
    coverLines: ['Recon-', 'naissance', 'faciale'],
    topics: ['OpenCV', 'MediaPipe', 'dlib'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: ink, spine: '#557060' },
    chapter: 'Projet ML / IA',
    chapterTitle: 'Verrouillage de sécurité',
    text: "Jusqu'à 5 visages suivis en temps réel. Un inconnu devant le clavier verrouille le poste, un visage autorisé ou un mot de passe le déverrouille."
  },
  {
    label: 'Projet agents IA',
    title: 'Skillforge',
    coverLines: ['Skill-', 'forge'],
    topics: ['Rust', 'MCP', 'Next.js'],
    art: 'path',
    colors: { cover: '#dfe7da', type: ink, spine: '#7f9a82' },
    chapter: 'Agents IA',
    chapterTitle: 'Un agent en environnement fermé',
    text: "Une application de bureau qui n'ouvre à l'agent que les skills et les outils du mod choisi, sans voir ni identifiant ni clé."
  },
]

export function Hero() {
  return (
    <Elias
      brand={{ name: 'Nagul', href: '#top' }}
      navLinks={{
        left: [
          { label: 'Accueil', href: '#top', active: true },
          { label: 'Expertise IA', href: '#expertise' }
        ],
        right: [
          { label: 'Projets', href: '#projet-rust' },
          { label: 'Parcours', href: '#parcours' },
          ...(servicesVisibles ? [{ label: 'Services', href: '/services' }] : [])
        ]
      }}
      navCta={{ label: 'Contact', href: '#contact' }}
      name={{ first: 'Nagul', last: 'Anthony', full: profile.name }}
      intro={{
        roles: [],
        headline: ['IA locale,', 'agents', 'et sécurité'],
        description: `J'installe des IA locales, je les entraîne sur vos données et je sécurise vos agents. Étudiant en B2 Cybersécurité à Ynov Lyon, je cherche un stage de 5 semaines.`
      }}
      portrait={{ src: '/anthony.webp', width: 1145, height: 1139, alt: "Portrait d'Anthony Nagul, pull noir zippé" }}
      books={books}
      bookCard={{ href: '#projet-rust', open: 'Ouvrir', close: 'Fermer et passer au projet suivant', folio: '1' }}
      letter={{
        eyebrow: 'Lettre à demain',
        greeting: 'Cher demain,',
        stamp: 'Sceller & envoyer',
        postmark: 'Demain',
        seal: 'A',
        sealing: 'Scellée pour demain',
        messages: [
          'Je rejoins une équipe cyber pour un stage de 5 semaines en juillet 2027.',
          'Je teste chaque modèle comme le ferait un attaquant.',
          'Je donne à chaque agent le contexte utile, et pas un token de plus.',
          "J'écris une note sur ce que j'apprends, chaque jour.",
          'Je déploie, je mesure, puis je corrige.'
        ],
        counter: 'Lettre'
      }}
      socialLinks={[
        { label: 'GitHub', href: profile.github },
        { label: 'LinkedIn', href: profile.linkedin },
        { label: 'CV', href: profile.cv }
      ]}
    />
  )
}
