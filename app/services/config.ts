// Page Services et mentions légales : rien ne doit être publié avant l'immatriculation de la micro-entreprise.
// Passer SERVICES_PUBLIES à true seulement une fois le SIREN obtenu et les mentions légales complétées.
// Tant qu'il vaut false, les deux pages répondent 404 en production et ne s'affichent qu'en développement.
export const SERVICES_PUBLIES = true;

// Adresse de l'entreprise, publiée dans les mentions légales et les CGV.
export const ADRESSE_PRO = "16 rue du 8 Mai, 69110 Sainte-Foy-lès-Lyon";

export const servicesVisibles = SERVICES_PUBLIES || process.env.NODE_ENV !== "production";

// Démo de sécurité IA (dossier ai-security-demo). La revue de sécurité ne s'affiche comme disponible
// que si la démo est terminée. Mettre l'adresse du dépôt public dans `depot` une fois publié.
export const demoSecurite = {
  terminee: true,
  depot: "",
};
