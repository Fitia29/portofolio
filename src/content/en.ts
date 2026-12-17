import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Ambinintsoa Fitia Rakotoarimalala, Junior Frontend Developer",
    description: "Portfolio of a junior frontend developer working with React, Next.js and TypeScript, based in Mauritius and available for remote work.",
  },
  nav: { about: "About", skills: "Skills", experience: "Experience", projects: "Projects", education: "Education", contact: "Contact me" },
  a11y: {
    skip: "Skip to content",
    mainMenu: "Main menu",
    menu: "Menu",
    close: "Close",
    language: "Select a language",
    home: "Home",
    portrait: "Portrait of Fitia",
  },
  hero: {
    role: "Junior Frontend Developer",
    headline: ["I turn mockups and APIs", "into lively, clear", "and robust interfaces."],
    intro:
      "I’m a junior frontend developer based in Mauritius, working with React, Next.js and TypeScript. Available immediately for a permanent, remote position.",
    projectsCta: "View my projects",
    contactCta: "Contact me",
  },
  about: {
    title: "About",
    statement:
      "I have a bachelor’s degree in computer science and have just completed a six-month frontend development internship at AllForOne. There, I worked on a public procurement platform, two showcase websites and a ticketing site built during a three-day hackathon.",
    approach: {
      title: "How I work",
      paragraphs: [
        "An interface doesn’t stop at the ideal case. I also plan for loading, errors and empty lists, and I use animation to guide, not to decorate.",
        "Alongside this, I’m studying for a Bachelor in computer science at MCCI Business School. My grounding in backend development, particularly with Django, helps me collaborate better with the teams that build APIs.",
      ],
    },
    strengths: {
      title: "My strengths",
      items: ["Delivering on tight deadlines, as part of a team", "Taking charge of a complete frontend", "Connecting an interface to an API"],
    },
    goal: {
      title: "My goal",
      text: "To join a product team on a permanent contract and grow by working on ambitious React and Next.js applications.",
    },
  },
  skills: {
    title: "My skills",
    categories: {
      frontend: "Frontend",
      languages: "Languages",
      styling: "Styling and animation",
      data: "Forms and data",
      backend: "Backend and databases",
      tools: "Tools",
      mobile: "Mobile",
      design: "Design and no-code",
    },
  },
  projects: {
    title: "Projects",
    intro: "A business platform, a ticketing site, a library app and two showcase websites.",
    roleLabel: "My role.",
    codeLabel: "Source code on GitHub",
    demoLabel: "Visit the site",
    items: {
      tikety: {
        subtitle: "Showcase website for an online ticketing service",
        context:
          "Discover upcoming shows and buy tickets. A client project completed in 3 days during a hackathon at AllForOne, in a team of 5.",
        role: "Navigation bar, hero with a ticket carousel, testimonials, FAQ and integration of the events API in the hero.",
        challenge: {
          title: "The challenge: the interactive ticket",
          text: "A ticket cut out with an SVG path, in a looping carousel. Its data comes from the API; loading, errors and the absence of events are all handled.",
        },
      },
      asgroupe: {
        subtitle: "Public procurement and business creation",
        context:
          "A platform for managing public procurement and supporting business creation, developed during my internship at AllForOne.",
        role: "Development of the entire frontend.",
      },
      lumina: {
        subtitle: "Library management",
        context:
          "Manage books, members and loans all in one place. A school project I completed on my own, from the database to the interface.",
        role: "Frontend and backend development: dashboard, catalog, loans, history and overdue items.",
        challenge: {
          title: "The challenge: an interface in three languages",
          text: "Django does not provide a Malagasy translation. I declared the language and created its translation files, in addition to the French ones.",
        },
      },
      hikigym: {
        subtitle: "Showcase website for a gym",
        context: "The site presents the gym and its membership plans. Built during my internship at AllForOne.",
        role: "Development of the entire site.",
      },
      "bebe-reve": {
        subtitle: "Showcase website for a baby store",
        context: "The site presents the store and its baby products. Built during my internship at AllForOne.",
        role: "Development of the entire site.",
      },
    },
  },
  experience: {
    title: ["Work", "experience"],
    date: "June to December 2026",
    job: "Frontend developer, internship",
    company: "AllForOne, 6 months",
    techLabel: "Technologies used",
    missions: [
      { title: "A&S Groupe France", text: "Development of the entire frontend of a platform for public procurement and business creation." },
      { title: "HikiGym and Bébé Rêve", text: "Complete development of two showcase websites, for a gym and a baby store." },
      { title: "Tikety hackathon", text: "Three days, a team of 5: navigation bar, ticket carousel, testimonials and FAQ for an online ticketing service." },
    ],
  },
  education: {
    title: "Education",
    degrees: [
      { date: "In progress", title: "Bachelor in Computer Science, 3rd year", place: "MCCI Business School" },
      { date: "December 2026", title: "Bachelor’s degree in Computer Science, Integration and Development track", place: "ESTI" },
      { date: "2023 to 2025", title: "1st and 2nd years of Computer Science", place: "IT University" },
      { date: "2023", title: "Baccalauréat, series D (high school diploma)", place: "Mention Assez bien" },
    ],
    languages: {
      title: "Languages",
      items: [
        { level: "C2", name: "DALF C2", language: "French" },
        { level: "B2", name: "DELF B2", language: "French" },
        { level: "C1", name: "Advanced 1 Certificate", language: "English" },
      ],
    },
    certifications: {
      title: "Certifications",
      items: [
        { date: "February 2026", title: "Data visualization", place: "Orange Digital Center" },
        { date: "January 2026", title: "No-code with Bubble.io", place: "Orange Digital Center" },
      ],
    },
  },
  contact: {
    title: ["Got a job opening?", "Let’s talk."],
    text: "I’m available immediately for a permanent, remote position.",
    whatsapp: "Open WhatsApp",
    cv: "Download my resume",
  },
  footer: { location: "Based in Mauritius", top: "Back to top" },
};
