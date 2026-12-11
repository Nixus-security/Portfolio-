# Audit unslop : accueil (/) et Services (/services)

Fait le 11 décembre 2026 avec le skill unslop (étapes 1 à 4), sur le site lancé en local et vu dans Chrome. Rien n'a encore été modifié.

## Verdict : slop léger

Le site est dessiné : une seule couleur d'accent (vert forêt), aucun dégradé de couleur, aucun texte en dégradé, aucun emoji, aucune lueur, des icônes Heroicons partout. Le hero de l'accueil (portrait, livre, lettre) n'appartient qu'à ce portfolio. Il reste des signes isolés, surtout dans la typo, le mouvement et le nombre de scènes 3D sur /services.

Le skill recommande donc le **mode retouche** : corriger seulement ce qui est listé, garder la palette, les polices de marque, la mise en page et les visuels. Les idées plus larges sont en suggestions à la fin.

## Signes trouvés

### Typographie
- Libellés en capitales très espacés (`uppercase tracking-[0.2em]`) : `app/sections/ui.tsx:9` (SectionTitle, donc tous les titres de section de l'accueil), `app/sections/AIExpertise.tsx:8`, `app/sections/Contact.tsx:20`, `app/sections/Skills.tsx:129`, `:193`, `:204`, `app/sections/RustProject.tsx:30`, `app/not-found.tsx:6`, `app/mentions-legales/page.tsx:32`, plus la navigation et « Lettre à demain » dans `components/ui/elias-author-hero.tsx`. Correction : casse de phrase, espacement normal.
- Titres en graisse 800 (`font-extrabold`, 27 occurrences) et 900 (`font-black`, 4). Le skill veut 400 à 600. Voir le conflit plus bas.
- Quatre familles chargées dans `app/layout.tsx` : Manrope, DM Sans, IBM Plex Mono et Inter (900 seulement, pour le nom géant et le logo du hero). Le skill en autorise deux, plus une mono. Inter est de trop.
- Chiffres sans `tabular-nums` (1 seule occurrence dans le projet) : barres de benchmark Rust (`65 ms`, `6,5 ms`), résultats du calculateur, « 20 fuites sur 30 », bandeau de chiffres de /services.
- Formats de facteur mélangés : « ×4 à ×120 » (/services), « ×120 » seul (accueil), « ×8 à ×13 » (benchmark). Choisir une forme.
- Points finaux sur des titres : « et sécurité. » (`app/sections/Hero.tsx:75`), « Une IA qui travaille chez vous, sans vous exposer. » (`AIExpertise.tsx`), « Du commerce à la cybersécurité. » (Parcours), « Une IA installée chez vous, entraînée pour votre métier. » (/services). Un titre n'a pas de point.

### Texte
- Affirmation à confirmer : « Certifié Claude Code » (`app/data.ts:177`). Si la certification existe, la nommer avec sa date ou un lien. Sinon, la retirer.
- Aucun mot creux, aucun point d'exclamation, aucun titre d'accueil du type « Bienvenue ». Rien d'autre à signaler.

### Composants et détails
- /services montre une scène 3D sur chaque bloc : hero, deux cartes IA locale, cinq vignettes dans la liste, démo. Le skill : un visuel là où il aide, pas sur chaque section. Neuf scènes diluent le banc d'entraînement, qui devrait être le moment fort.
- Le visuel du hero de /services (« noyau », cage géodésique avec engrenages) est un objet abstrait. Il ne montre pas ce qui est vendu, contrairement au banc d'entraînement ou au serveur local.
- Rayons de boutons mélangés : `rounded-md` sur les boutons du site, `rounded-full` sur le bouton de la visite guidée (`components/scroll/AutoTour.tsx:97`, `:110`) et sur le bouton Contact de la navigation du hero.
- Pastilles pleines arrondies pour les technos (RustProject) et les compétences (Parcours) : acceptable, mais à garder discrètes (texte mono, fond sage), pas plus.

### Mouvement
- Trop d'entrées : apparitions au scroll sur environ 32 éléments de /services, en plus des listes de l'accueil et des lettres une à une du hero. Le skill : une seule entrée courte au chargement, puis du mouvement qui explique quelque chose.
- Courbe avec dépassement (`cubic-bezier(0.34, 1.56, 0.64, 1)`) sur les cases de la démo, `app/globals.css`. Remplacer par la courbe du site `cubic-bezier(0.16, 1, 0.3, 1)`.
- `transition` générique sur les boutons (`app/sections/ui.tsx:49`, `:64`, `AutoTour.tsx`, bouton du contact de /services). Nommer les propriétés : `transition-[background-color,transform,box-shadow]`.

### Espacement et couleur
- Peu de valeurs arbitraires : `max-h-[560px]`, `lg:min-h-[520px]`, `rounded-[3px]`, `text-[11px]` dans le hero. Toutes sur la grille de 4 px ou justifiées, sauf `rounded-[3px]` (passer à 4).
- Couleur : rien à corriger. Le dégradé radial des panneaux 3D reste dans un seul neutre (blanc vers sauge très clair), ce que le skill autorise.

## Conflits avec AGENTS.md
- Graisses : le skill veut des titres en 400 à 500. AGENTS.md ne l'exige pas, et Manrope ExtraBold fait partie de la marque du site. Je propose de garder 800 pour les grands titres et de descendre à 600 pour les titres de cartes et de listes.
- Icônes : le skill prend Lucide par défaut, AGENTS.md l'interdit. Le site utilise déjà Heroicons, on le garde.
- Animations : AGENTS.md dit déjà « anime peu, avec un but ». Les deux règles vont dans le même sens.

## Direction proposée
- **Produit.** Anthony Nagul installe et entraîne des IA locales et sécurise des agents pour les PME et les particuliers, et cherche un stage de 5 semaines en juillet 2027.
- **Caractère.** Exact, discret, un peu artisanal.
- **Monde.** L'établi de l'horloger et le banc de mesure : porcelaine, acier, vert forêt, instruments gradués.
- **Moments.** Sur l'accueil, le hero portrait, livre et lettre. Sur /services, le banc d'entraînement 3D (seul visuel fort de la page) et la grille d'essais de la démo.
- **Signature.** Les graduations d'instrument (fines encoches, une sur cinq plus longue), déjà présentes dans le cadran et le périmètre 3D. On les reprend comme filet sous les chiffres clés, et nulle part ailleurs.

## Ce que la retouche changerait
1. Libellés en casse de phrase, sans espacement large.
2. Titres sans point final.
3. `tabular-nums` sur tous les chiffres, un seul format pour les facteurs.
4. Retirer Inter : nom géant et logo en Manrope 800.
5. /services : garder la 3D dans le hero (remplacer le noyau par le banc d'entraînement ou le serveur local), les deux cartes IA locale et la démo. Retirer les cinq vignettes de la liste de prix.
6. Une seule entrée au chargement par page. Garder seulement les animations qui expliquent quelque chose : trait des chiffres, cases de la démo, résultat du calculateur.
7. Courbe unique, transitions nommées, boutons au même rayon (`rounded-md`).
8. « Certifié Claude Code » : à confirmer ou retirer.

## Suggestions plus larges (non incluses dans la retouche)
- Filet gradué en signature sous le bandeau de chiffres de /services et sous les chiffres de la section Expertise.
- Sur téléphone, une seule scène 3D par écran visible pour alléger le rendu.

---

Audit fait avec unslop par Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
