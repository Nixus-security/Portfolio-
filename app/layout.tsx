import type { Metadata } from "next";
import { Manrope, DM_Sans, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], weight: ["300", "500", "700", "800"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["900"], variable: "--font-inter", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-plex-mono", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Anthony Nagul, cybersécurité appliquée à l'IA",
  description:
    "Expert Claude Code, systèmes agentiques et sécurité des systèmes IA. Étudiant en B2 Cybersécurité à Ynov Lyon, en recherche de stage.",
  authors: [{ name: "Anthony Nagul" }],
  openGraph: {
    title: "Anthony Nagul, cybersécurité appliquée à l'IA",
    description: "Systèmes agentiques, sécurité IA et machine learning en Rust. Stage de 5 semaines recherché pour juillet 2027.",
    type: "website",
    locale: "fr_FR",
    images: ["/anthony.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${manrope.variable} ${dmSans.variable} ${inter.variable} ${plexMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
