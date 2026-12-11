<contexte>
Je suis étudiant en B2 Cybersécurité (Ynov Lyon) et je prépare une activité freelance : « des agents IA pour les PME, installés sans les exposer ». Ma micro-entreprise n'est pas encore créée (immatriculation visée début 2027). Je cherche aussi un stage de 5 semaines en juillet 2027 : mon portfolio doit continuer à le dire.

Portfolio : /home/antho/Portfolio-new (Next.js, TypeScript, Tailwind v4). Contenu dans app/data.ts, sections dans app/sections/, navigation du hero dans app/sections/Hero.tsx, intermèdes 3D dans components/scroll/scenes.ts. Lancer et vérifier depuis WSL avec le node de nvm.

Le dépôt contient des changements non commités (portfolio, CV, modèles 3D, skills). Ne les annule pas et ne les mélange pas à ton travail.
</contexte>

<objectif>
Deux livrables, dans cet ordre, parce que la page Services s'appuie sur la démo.
</objectif>

<livrable_1 nom="Démo de sécurité IA">
But : prouver à un dirigeant de PME et à un recruteur que je sais trouver une faille dans un assistant IA et la corriger. Mon portfolio le promet sans le montrer.

Contenu, dans un dossier séparé /home/antho/ai-security-demo :
1. Un petit assistant volontairement vulnérable, qui lit des documents et dispose d'au moins un outil sensible (par exemple envoyer un message). Outils simulés, données et secrets fictifs.
2. Une attaque par injection de prompt indirecte : un document piégé pousse l'assistant à faire sortir un faux secret.
3. Les correctifs : permissions d'outils limitées, validation humaine des actions sensibles, séparation des données et des consignes. Explique ce que chacun bloque et ce qu'il ne bloque pas.
4. Des mesures : le taux de réussite de l'attaque avant et après, sur plusieurs documents piégés et plusieurs essais, avec le modèle et la date. Inclus des documents normaux pour vérifier que l'assistant corrigé reste utile.
5. Un README en français : le scénario, une trace de l'attaque, les résultats, les limites, comment relancer.

Avant de coder, demande-moi quel modèle utiliser (local et gratuit, ou API payante avec son coût estimé). La démo doit pouvoir se rejouer sans clé API à partir de traces enregistrées et identifiées comme telles.

La démo n'attaque que son propre assistant, en local. Aucun système tiers.
</livrable_1>

<livrable_2 nom="Page Services">
But : qu'un dirigeant de PME comprenne en moins d'une minute ce que je vends, à quel prix, et comment me contacter.

Une route /services qui reprend le design existant, accessible depuis la navigation et la section contact, lisible sur téléphone.

Offres et prix (euros) :
| Offre | Durée | Prix | Le client repart avec |
|---|---|---|---|
| Diagnostic IA | 1 jour | 400, déduits d'une commande suivante | trois tâches à automatiser, classées par gain et par risque |
| Automatisation ou agent livré | 3 à 5 jours | 900 à 1 500 | une tâche automatisée avec validation humaine, mode d'emploi, 1 h de prise en main, 2 semaines de corrections |
| Agent de code pour une équipe technique | 2 jours | 1 200 | Claude Code configuré selon ses règles (skills, hooks, sous-agents, MCP) |
| Revue de sécurité d'un assistant IA | 2 à 3 jours | 600 à 1 200 | failles classées par gravité, correctifs, nouveau test |
| Maintenance | une demi-journée par mois | 120 par mois | surveillance, corrections, point mensuel |

À écrire clairement : autorisation écrite avant tout test de sécurité ; les coûts d'API sont payés par le client ; une revue couvre ce qui a été testé à sa date, sans garantir l'absence de faille ; « TVA non applicable, art. 293 B du CGI ».

La revue de sécurité ne s'affiche comme disponible que si le livrable 1 est terminé, avec un lien vers lui.

Je n'ai encore ni client ni SIREN : n'invente aucune référence, aucun témoignage, aucun chiffre. Prépare les mentions légales avec des champs à compléter clairement visibles. La page ne doit pas être mise en ligne avant mon immatriculation.

Ne mets pas sur la page mes marges, mes scénarios de revenus ni les prix des concurrents.
</livrable_2>

<regles>
- Ne commite, ne pousse, ne publie aucun dépôt et ne déploie rien sans mon accord.
- Réponds en français, simplement.
- Arrête-toi après le livrable 1 pour me montrer les résultats avant de commencer la page.
</regles>

<termine_quand>
- La démo se lance avec une seule commande documentée, l'attaque réussit sur la version vulnérable, et les résultats avant et après viennent d'exécutions réelles (donne la sortie). Si un correctif ne bloque pas l'attaque, dis-le.
- Le contrôle des types passe, /services s'affiche sans erreur en console, sur ordinateur et sur un écran de 375 px, et la page d'accueil n'a pas régressé.
</termine_quand>
