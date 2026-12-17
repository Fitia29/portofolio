import type { Dictionary } from "./types";

export const fr: Dictionary = {
  meta: {
    title: "Ambinintsoa Fitia Rakotoarimalala, Développeuse Frontend Junior",
    description: "Portfolio d’une développeuse frontend junior React, Next.js et TypeScript, basée à Maurice et disponible en télétravail.",
  },
  nav: { about: "À propos", skills: "Compétences", experience: "Expérience", projects: "Projets", education: "Formation", contact: "Me contacter" },
  a11y: {
    skip: "Aller au contenu",
    mainMenu: "Menu principal",
    menu: "Menu",
    close: "Fermer",
    language: "Choisir la langue",
    home: "Accueil",
    portrait: "Portrait de Fitia",
  },
  hero: {
    role: "Développeuse Frontend Junior",
    headline: ["Je transforme des maquettes", "et des API en interfaces", "vivantes, claires et solides."],
    intro:
      "Développeuse frontend junior basée à Maurice, je travaille avec React, Next.js et TypeScript. Disponible immédiatement pour un CDI en télétravail.",
    projectsCta: "Voir mes projets",
    contactCta: "Me contacter",
  },
  about: {
    title: "À propos",
    statement:
      "Titulaire d’une licence en informatique, je viens de terminer six mois de stage en développement frontend chez AllForOne. J’y ai travaillé sur une plateforme de marchés publics, deux sites vitrines et une billetterie livrée en trois jours de hackathon.",
    approach: {
      title: "Ma façon de travailler",
      paragraphs: [
        "Une interface ne s’arrête pas au cas idéal. Je prévois aussi le chargement, les erreurs et les listes vides, et j’utilise l’animation pour guider, pas pour décorer.",
        "Je poursuis en parallèle un Bachelor en informatique à la MCCI Business School. Mes bases en backend, avec Django notamment, m’aident à mieux collaborer avec les équipes qui construisent les API.",
      ],
    },
    strengths: {
      title: "Mes points forts",
      items: ["Livrer dans des délais courts, en équipe", "Prendre en charge un frontend complet", "Relier une interface à une API"],
    },
    goal: {
      title: "Mon objectif",
      text: "Rejoindre une équipe produit en CDI et progresser sur des applications React et Next.js ambitieuses.",
    },
  },
  skills: {
    title: "Mes compétences",
    categories: {
      frontend: "Frontend",
      languages: "Langages",
      styling: "Styles et animation",
      data: "Formulaires et données",
      backend: "Backend et bases de données",
      tools: "Outils",
      mobile: "Mobile",
      design: "Design et no-code",
    },
  },
  projects: {
    title: "Projets",
    intro: "Une plateforme métier, une billetterie, une application de bibliothèque et deux sites vitrines.",
    roleLabel: "Mon rôle.",
    codeLabel: "Code source sur GitHub",
    demoLabel: "Voir le site",
    items: {
      tikety: {
        subtitle: "Site vitrine d’une billetterie en ligne",
        context:
          "Découvrir les spectacles à venir et acheter ses billets. Projet client réalisé en 3 jours lors d’un hackathon à AllForOne, dans une équipe de 5.",
        role: "Barre de navigation, hero avec carrousel de tickets, témoignages, FAQ et intégration de l’API des événements dans le hero.",
        challenge: {
          title: "Le défi : le ticket interactif",
          text: "Un ticket découpé avec un tracé SVG, dans un carrousel en boucle. Ses données viennent de l’API ; le chargement, les erreurs et l’absence d’événement sont gérés.",
        },
      },
      asgroupe: {
        subtitle: "Marchés publics et création d’entreprise",
        context:
          "Plateforme de gestion des marchés publics et d’aide à la création d’entreprise, réalisée pendant mon stage chez AllForOne.",
        role: "Développement de l’ensemble du frontend.",
        // challenge: { title: "Le défi : …", text: "…" },
      },
      lumina: {
        subtitle: "Gestion de bibliothèque",
        context:
          "Gérer les livres, les membres et les emprunts depuis un même espace. Projet d’école réalisé seule, de la base de données à l’interface.",
        role: "Développement frontend et backend : tableau de bord, catalogue, emprunts, historique et retards.",
        challenge: {
          title: "Le défi : une interface en trois langues",
          text: "Django ne fournit pas de traduction en malgache. J’ai déclaré cette langue et créé ses fichiers de traduction, en plus du français.",
        },
      },
      hikigym: {
        subtitle: "Site vitrine d’une salle de sport",
        context: "Le site présente la salle et ses abonnements. Réalisé pendant mon stage chez AllForOne.",
        role: "Développement de l’ensemble du site.",
      },
      "bebe-reve": {
        subtitle: "Site vitrine d’une boutique pour bébés",
        context: "Le site présente la boutique et ses produits pour bébés. Réalisé pendant mon stage chez AllForOne.",
        role: "Développement de l’ensemble du site.",
      },
    },
  },
  experience: {
    title: ["Expérience", "professionnelle"],
    date: "Juin à décembre 2026",
    job: "Développeuse frontend, stage",
    company: "AllForOne, 6 mois",
    techLabel: "Technologies utilisées",
    missions: [
      { title: "A&S Groupe France", text: "Développement de l’ensemble du frontend d’une plateforme de marchés publics et d’aide à la création d’entreprise." },
      { title: "HikiGym et Bébé Rêve", text: "Création complète de deux sites vitrines, pour une salle de sport et une boutique pour bébés." },
      { title: "Hackathon Tikety", text: "Trois jours, une équipe de 5 : barre de navigation, carrousel de tickets, témoignages et FAQ d’une billetterie en ligne." },
    ],
  },
  education: {
    title: "Formation",
    degrees: [
      { date: "En cours", title: "Bachelor Informatique, 3ᵉ année", place: "MCCI Business School" },
      { date: "Décembre 2026", title: "Licence Informatique, parcours Intégration et Développement", place: "ESTI" },
      { date: "2023 à 2025", title: "1ʳᵉ et 2ᵉ années d’informatique", place: "IT University" },
      { date: "2023", title: "Baccalauréat série D", place: "Mention Assez bien" },
    ],
    languages: {
      title: "Langues",
      items: [
        { level: "C2", name: "DALF C2", language: "Français" },
        { level: "B2", name: "DELF B2", language: "Français" },
        { level: "C1", name: "Advanced 1 Certificate", language: "Anglais" },
      ],
    },
    certifications: {
      title: "Certifications",
      items: [
        { date: "Février 2026", title: "Data visualisation", place: "Orange Digital Center" },
        { date: "Janvier 2026", title: "No-code avec Bubble.io", place: "Orange Digital Center" },
      ],
    },
  },
  contact: {
    title: ["Un poste à pourvoir ?", "Parlons-en."],
    text: "Je suis disponible immédiatement pour un CDI en télétravail.",
    whatsapp: "Ouvrir WhatsApp",
    cv: "Télécharger mon CV",
  },
  footer: { location: "Basée à Maurice", top: "Retour en haut" },
};
