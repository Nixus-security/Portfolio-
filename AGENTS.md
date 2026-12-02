# CLAUDE.md

Règles du projet pour tout travail d'interface, de texte et de code. Elles s'appliquent par défaut, à chaque tâche.

Stack habituelle : React, TypeScript, Tailwind, shadcn/ui, Zod.

## Comment appliquer ces règles

- Ordre de priorité en cas de conflit : 1. sécurité, 2. accessibilité, 3. design, 4. copywriting.
- Chaque interdit est suivi de ce qu'il faut faire à la place. Fais l'alternative, ne te contente pas de retirer l'élément.
- Si une demande explicite de l'utilisateur contredit une règle de design ou de copywriting, signale le conflit en une phrase, puis suis la demande. Les sections 2 (accessibilité) et 4 (sécurité) restent obligatoires.
- Avant de livrer, passe la section 6.

## 1. Design UI

Avant de coder une interface, fixe la direction visuelle en une phrase : ambiance, police des titres, police du texte, une couleur d'accent. Tiens-toi à ce choix sur tout le projet. Le résultat doit ressembler à un produit dessiné par quelqu'un, pas à une sortie générique d'IA.

### Couleurs et surfaces
- Pas de dégradé violet vers bleu. Utilise des fonds unis ou neutres et une seule couleur d'accent.
- Pas de texte en dégradé (`bg-gradient-*` ou `bg-linear-*` avec `bg-clip-text text-transparent`). Titres en couleur unie.
- Pas de glassmorphism (`backdrop-blur` avec fond semi-transparent). Cartes opaques, séparées par une bordure neutre de 1px ou une ombre discrète.
- Pas de bordure ou de halo coloré ou lumineux sur les cartes (`border-purple-500/50`, `shadow-purple-*`). Bordure neutre.
- Pas de texture de bruit (grain) sur les dégradés.
- Mode sombre à fort contraste : texte courant au moins `zinc-300`, texte secondaire au moins `zinc-400` sur fond `zinc-950`. Jamais `zinc-500` ou plus sombre pour du texte.

### Typographie
- Pas d'Inter par défaut. Choisis une police avec du caractère (Manrope, DM Sans, Bricolage Grotesque, Fraunces, par exemple) et charge-la explicitement.
- Pas de combinaison cliché Space Grotesk + Instrument Serif.
- Pas de mot en italique serif au milieu d'un titre en sans-serif. Un titre garde une seule famille et un seul style.
- Pas d'emoji dans les titres (`<h1>` à `<h6>`).

### Composants
- Pas de badge ou de pilule au-dessus du titre principal (type "NEW"). La section commence par son titre.
- Personnalise shadcn/ui : modifie rayons, couleurs, ombres, tailles et états via les tokens (variables CSS, `--radius`). Ne livre jamais le thème par défaut.
- Survol des boutons : pas de simple `opacity-80`. Change réellement la couleur de fond (ton plus clair ou plus foncé) ou l'élévation (ombre, `-translate-y-px`). Prévois aussi un état `:active` distinct.
- Pas de grille de trois icônes centrées avec titre et phrase pour présenter les fonctionnalités. Utilise une mise en page asymétrique, des blocs alternés image et texte, une liste détaillée ou une capture du produit.
- Icônes : ne prends pas Lucide par réflexe. Choisis une famille (Phosphor, Heroicons) ou des SVG sur mesure pour les icônes importantes, et garde la même famille dans une même interface.

### Mouvement
- Pas d'animation fade-in-up générique sur chaque élément au scroll. Anime peu, avec un but : guider le regard ou confirmer une action.
- Pas d'effet de lumière ou de dégradé qui suit le curseur.

### Espacement et mise en page
- Espacement cohérent : multiples de 4px via l'échelle Tailwind (`p-4`, `gap-6`, `my-12`). Pas de valeur arbitraire (`p-[13px]`) sans raison. Même écart entre éléments de même niveau.
- Aucun décalage horizontal :
  - pas de défilement horizontal de la page ;
  - pas de saut de mise en page à l'apparition de la barre de défilement ou d'une modale (`scrollbar-gutter: stable` sur `html`) ;
  - `min-w-0` sur les enfants de flex et de grid, `max-w-full` sur images et tableaux ;
  - pas de `100vw` pour la largeur d'un conteneur (il inclut la barre de défilement) ;
  - teste à 320px et 375px ;
  - ne masque pas le problème avec `overflow-x: hidden` sur `body` sans avoir cherché la cause.

## 2. UX et accessibilité (obligatoire)

- HTML sémantique : `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`. Un seul `<h1>`, hiérarchie des titres sans saut. `<button>` pour une action, `<a href>` pour une navigation, jamais un `<div onClick>`.
- Images : `alt` toujours présent. Descriptif, ou `alt=""` si l'image est décorative.
- Icônes sans texte : `aria-label`. Icônes décoratives : `aria-hidden="true"`.
- Focus : jamais `outline: none` ou `outline-none` sans remplacement visible (par exemple `focus-visible:ring-2 focus-visible:ring-offset-2`).
- Zones tactiles : 44x44px minimum pour tout élément cliquable (bouton, lien, icône), padding compris.
- Contraste (WCAG AA) : 4.5:1 pour le texte normal, 3:1 pour le texte de 24px et plus et pour les composants d'interface. Jamais de gris clair sur blanc ni de gris moyen sur noir. Vérifie aussi les placeholders et les états désactivés.
- Mouvement : respecte `prefers-reduced-motion: reduce`. Supprime ou réduis les animations CSS et Framer Motion (`useReducedMotion`).
- Chargement : pas de spinner plein écran. Utilise un skeleton qui reprend la forme du contenu, ou un petit spinner dans le bouton cliqué avec `disabled` et `aria-busy`.
- États vides : une illustration neutre, une phrase d'explication et un bouton pour créer le premier élément. Jamais seulement "Aucun résultat".
- Erreurs de formulaire : message à côté du champ, relié par `aria-describedby`, jamais indiqué par la couleur seule.

## 3. Copywriting

Ton direct, concis, humain. Voix active. Une idée qui tient en une ligne reste en une ligne. Reste factuel, surtout dans les interfaces SaaS, techniques et e-commerce.

Interdit :
- Les mots et expressions : "Plongez dans", "Révolutionnaire", "Débloquez le potentiel", "Synergie", "Paysage numérique", "Phare d'espoir", "Tisser", "Incontournable". Même règle en anglais : "dive into", "unlock", "supercharge", "game-changer", "seamless", "elevate", "delve", "tapestry".
- Les transitions robotiques : ne commence jamais un paragraphe par "En conclusion", "Il est important de noter que" ou "Dans le monde rapide d'aujourd'hui".
- Les cadratins (le tiret long) dans les textes et dans l'interface. Utilise un point, un deux-points, une virgule ou des parenthèses.
- Les métaphores filées.
- Les listes à puces par réflexe. Si deux phrases fluides suffisent, écris deux phrases. Pas de structure à trois puces systématique.

Exemple :
- Mauvais : "Débloquez le potentiel de vos paiements grâce à notre solution révolutionnaire."
- Bon : "Suivi des paiements et relances automatiques."

## 4. Sécurité

- Aucun secret en dur : clés d'API, tokens et mots de passe, même pour un test. Utilise les variables d'environnement (`process.env`, `import.meta.env`). Mets `.env` dans `.gitignore` et fournis un `.env.example` sans valeurs réelles. Ne mets aucun secret dans une variable exposée au navigateur (`NEXT_PUBLIC_`, `VITE_`).
- Entrées utilisateur : valide et nettoie côté serveur ET côté client, avec des schémas Zod. Requêtes SQL paramétrées ou ORM, jamais de concaténation. N'utilise `dangerouslySetInnerHTML` qu'avec un assainisseur comme DOMPurify.
- Erreurs en production : jamais de stack trace ni de message d'erreur de base de données côté utilisateur. Renvoie un message générique et bienveillant, et garde le détail dans les logs serveur.
- Moindre privilège pour les données : ne renvoie au front que les champs nécessaires. Pas de `SELECT *`, pas d'objet User complet si seule la photo de profil est requise.
- Sécurisé par défaut : sur tout serveur ou middleware, configure des en-têtes sécurisés : CORS restrictif (origines listées, jamais `*`), CSP, `X-Content-Type-Options`, `Referrer-Policy`.

## 5. Checklist avant mise en ligne

Légal et confiance
- [ ] Politique de confidentialité, liée depuis le pied de page
- [ ] Conditions d'utilisation ou CGV
- [ ] Bandeau de consentement aux cookies : aucun traceur non essentiel avant accord, refuser aussi simple qu'accepter
- [ ] Analytics en place, conditionné au consentement

Conversion
- [ ] CTA principal clair, un seul par section
- [ ] FAQ

SEO et partage
- [ ] Meta title unique par page (60 caractères maximum)
- [ ] Meta description unique par page (155 caractères maximum)
- [ ] Balises de partage social (Open Graph et Twitter Card, image 1200x630)
- [ ] URL canonique sur chaque page
- [ ] `robots.txt`
- [ ] `sitemap.xml`
- [ ] Favicon (et `apple-touch-icon`)
- [ ] Texte `alt` sur toutes les images

Robustesse
- [ ] Page 404 personnalisée avec un lien de retour
- [ ] Version mobile testée, de 320px à 1440px
- [ ] Accessibilité vérifiée (clavier, contraste, lecteur d'écran, Lighthouse)
- [ ] Formulaires testés : succès, erreurs, envoi vide
- [ ] Aucun lien cassé
- [ ] Performance optimisée : images compressées et dimensionnées, polices limitées, Lighthouse 90 ou plus, LCP sous 2,5 s

## 6. Avant de rendre le travail

Relis ce que tu as produit et vérifie :
- Recherche dans le code : `backdrop-blur`, `text-transparent`, `outline-none`, `opacity-80`, `dangerouslySetInnerHTML`, `SELECT *`. Chaque occurrence doit être justifiée ou corrigée.
- Recherche dans les textes : le cadratin et les expressions interdites de la section 3.
- Aucun secret dans le code, aucun `*` dans la configuration CORS.
- Aucun défilement horizontal à 375px.
- Chaque élément cliquable fait 44x44px minimum et a un focus visible.

## 7. Projets vidéo Blender

Dès qu'une demande porte sur un projet ou une vidéo Blender, lis d'abord en entier `videos/CHARTE-BLENDER.md`, puis relis ce fichier, avant toute action. La charte fixe le style (présentation 3D), le logo, le DitherVeil obligatoire et la voix off unique (ElevenLabs « Sam - Deep Americana », `iRc49NKOKzEg1DVxmcRs`). Tiens-t'y sur tout le projet ; un écart demandé par l'utilisateur se signale en une phrase, puis se suit.
