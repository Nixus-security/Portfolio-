'use client'

import Elias, { type EliasBook } from '@/components/ui/elias-author-hero'
import { profile } from '../data'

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
    text: "Trois modèles codés from scratch en Python et en Rust, sans dépendance. Mêmes prédictions, entraînement jusqu'à 120 fois plus rapide en Rust."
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
    text: 'Collecte de données, features, modèles ML, stratégies et backtesting 2021-2025. Connecté aux API Alpaca et Interactive Brokers, déployé avec systemd.'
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
    label: 'Autre projet',
    title: 'Netscan',
    coverLines: ['Net-', 'scan'],
    topics: ['Nmap', 'Wireshark'],
    art: 'path',
    colors: { cover: '#dfe7da', type: ink, spine: '#7f9a82' },
    chapter: 'Sécurité réseau',
    chapterTitle: 'Scanner réseau',
    text: "Un scanner réseau qui s'appuie sur Nmap et Wireshark."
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
          { label: 'Parcours', href: '#parcours' }
        ]
      }}
      navCta={{ label: 'Contact', href: '#contact' }}
      navStatus={{ label: 'Disponible', detail: 'Stage juillet 2027' }}
      name={{ first: 'Nagul', last: 'Anthony', full: profile.name }}
      intro={{
        roles: ['IA & agents', 'Claude Code', 'Cybersécurité'],
        headline: ['Agents IA,', 'modèles', 'et sécurité.'],
        description: `Expert Claude Code, je conçois des systèmes agentiques et je sécurise des systèmes IA. Étudiant en B2 Cybersécurité à Ynov Lyon, je cherche un stage de 5 semaines.`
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
