import type { Dictionary } from "./types";

// Traduction automatique corrigée : à relire par une personne de langue malgache avant la mise en ligne.
export const mg: Dictionary = {
  meta: {
    title: "Ambinintsoa Fitia Rakotoarimalala, Mpamorona rindrambaiko frontend",
    description: "Portfolio-na mpamorona rindrambaiko frontend vao manomboka, mampiasa React, Next.js ary TypeScript, monina eto Maorisy ary afaka miasa lavitra.",
  },
  nav: { about: "Momba ahy", skills: "Fahaiza-manao", experience: "Traikefa", projects: "Tetikasa", education: "Fianarana", contact: "Mifandraisa amiko" },
  a11y: {
    skip: "Mandehana any amin’ny votoaty",
    mainMenu: "Menio lehibe",
    menu: "Menio",
    close: "Akatona",
    language: "Safidio ny fiteny",
    home: "Fandraisana",
    portrait: "Sarin’i Fitia",
  },
  hero: {
    role: "Mpamorona rindrambaiko frontend vao manomboka",
    headline: ["Avadiko ho interface velona,", "mazava ary matanjaka", "ny maquette sy ny API."],
    intro:
      "Mpamorona rindrambaiko frontend vao manomboka aho, monina eto Maorisy, ary mampiasa React, Next.js ary TypeScript. Vonona avy hatrany hiasa lavitra amin’ny fifanarahana maharitra (CDI).",
    projectsCta: "Jereo ny tetikasako",
    contactCta: "Mifandraisa amiko",
  },
  about: {
    title: "Momba ahy",
    statement:
      "Manana mari-pahaizana licence amin’ny informatika aho ary vao avy nahavita fampiharana asa enim-bolana momba ny frontend tao amin’ny AllForOne. Niasa tamin’ny sehatra fitantanana tsenam-panjakana, tranonkala fampisehoana roa ary tranonkala fivarotana tapakila vita tao anatin’ny hackathon telo andro aho.",
    approach: {
      title: "Ny fomba fiasako",
      paragraphs: [
        "Tsy mijanona amin’ny toe-javatra tonga lafatra ny interface. Eritreretiko ihany koa ny fotoana fiandrasana, ny hadisoana ary ny lisitra banga, ary mampiasa sary mihetsika aho mba hitarihana, fa tsy ho haingo.",
        "Mianatra Bachelor informatika ao amin’ny MCCI Business School koa aho amin’izao fotoana izao. Ny fototra ananako amin’ny backend, indrindra amin’ny Django, dia manampy ahy hiara-miasa tsara kokoa amin’ireo ekipa manamboatra ny API.",
      ],
    },
    strengths: {
      title: "Ny tanjako",
      items: ["Manatontosa asa ao anatin’ny fe-potoana fohy, miaraka amin’ny ekipa", "Miandraikitra frontend manontolo", "Mampifandray interface amin’ny API"],
    },
    goal: {
      title: "Ny tanjoko",
      text: "Hiditra amin’ny ekipa mpamorona vokatra amin’ny fifanarahana maharitra ary hampivelatra ny fahaizako amin’ny rindrambaiko React sy Next.js.",
    },
  },
  skills: {
    title: "Ny fahaizako",
    categories: {
      frontend: "Frontend",
      languages: "Fiteny fandaharana",
      styling: "Style sy sary mihetsika",
      data: "Formulaire sy angona",
      backend: "Backend sy tahiry angona",
      tools: "Fitaovana",
      mobile: "Finday",
      design: "Design sy no-code",
    },
  },
  projects: {
    title: "Tetikasa",
    intro: "Sehatra ho an’ny orinasa, tranonkala fivarotana tapakila, rindrambaiko tranomboky ary tranonkala fampisehoana roa.",
    roleLabel: "Ny anjara asako.",
    codeLabel: "Kaody loharano ao amin’ny GitHub",
    demoLabel: "Jereo ny tranonkala",
    items: {
      tikety: {
        subtitle: "Tranonkala fampisehoana ho an’ny fivarotana tapakila an-tserasera",
        context:
          "Hahitana ny fampisehoana ho avy sy hividianana tapakila. Tetikasa mpanjifa vita tao anatin’ny 3 andro nandritra ny hackathon tao amin’ny AllForOne, tao anatin’ny ekipa misy olona 5.",
        role: "Barre de navigation, hero misy carrousel tapakila, hevitry ny mpanjifa, FAQ ary fampidirana ny API-n’ny hetsika ao amin’ny hero.",
        challenge: {
          title: "Ny fanamby: ny tapakila interactif",
          text: "Tapakila notapahina tamin’ny tsipika SVG, ao anaty carrousel miverimberina. Avy amin’ny API ny angonany; voakarakara ny fiandrasana, ny hadisoana ary ny tsy fisian’ny hetsika.",
        },
      },
      asgroupe: {
        subtitle: "Tsenam-panjakana sy fananganana orinasa",
        context:
          "Sehatra fitantanana tsenam-panjakana sy fanampiana amin’ny fananganana orinasa, novolavolaina nandritra ny fampiharana asa nataoko tao amin’ny AllForOne.",
        role: "Famolavolana ny frontend manontolo.",
      },
      lumina: {
        subtitle: "Fitantanana tranomboky",
        context:
          "Mitantana ny boky, ny mpikambana ary ny fampindramam-boky amin’ny toerana iray. Tetikasa an-tsekoly nataoko irery, hatramin’ny tahiry angona ka hatramin’ny interface.",
        role: "Famolavolana frontend sy backend: tontonana, katalaogy, fampindramam-boky, tantara ary fahatarana.",
        challenge: {
          title: "Ny fanamby: interface amin’ny fiteny telo",
          text: "Tsy manome fandikana amin’ny teny malagasy i Django. Nampidiriko io fiteny io ary namboariko ny rakitra fandikana azy, ankoatra ny teny frantsay.",
        },
      },
      hikigym: {
        subtitle: "Tranonkala fampisehoana ho an’ny toeram-panatanjahan-tena",
        context: "Mampiseho ny toerana sy ny famandrihana ho mpikambana ny tranonkala. Vita nandritra ny fampiharana asa nataoko tao amin’ny AllForOne.",
        role: "Famolavolana ny tranonkala manontolo.",
      },
      "bebe-reve": {
        subtitle: "Tranonkala fampisehoana ho an’ny fivarotana entan-jazakely",
        context: "Mampiseho ny fivarotana sy ny entana ho an’ny zazakely ny tranonkala. Vita nandritra ny fampiharana asa nataoko tao amin’ny AllForOne.",
        role: "Famolavolana ny tranonkala manontolo.",
      },
    },
  },
  experience: {
    title: ["Traikefa", "arak’asa"],
    date: "Jona ka hatramin’ny Desambra 2026",
    job: "Mpamorona frontend, fampiharana asa",
    company: "AllForOne, 6 volana",
    techLabel: "Teknolojia nampiasaina",
    missions: [
      { title: "A&S Groupe France", text: "Famolavolana ny frontend manontolo ho an’ny sehatra momba ny tsenam-panjakana sy ny fananganana orinasa." },
      { title: "HikiGym sy Bébé Rêve", text: "Famolavolana manontolo ny tranonkala fampisehoana roa, ho an’ny toeram-panatanjahan-tena sy ny fivarotana entan-jazakely." },
      { title: "Hackathon Tikety", text: "Telo andro, ekipa misy olona 5: barre de navigation, carrousel tapakila, hevitry ny mpanjifa ary FAQ ho an’ny fivarotana tapakila an-tserasera." },
    ],
  },
  education: {
    title: "Fianarana",
    degrees: [
      { date: "Mbola mitohy", title: "Bachelor Informatika, taona faha-3", place: "MCCI Business School" },
      { date: "Desambra 2026", title: "Licence Informatika, Intégration et Développement", place: "ESTI" },
      { date: "2023 ka hatramin’ny 2025", title: "Taona voalohany sy faharoa, Informatika", place: "IT University" },
      { date: "2023", title: "Baccalauréat série D", place: "Mention Assez bien" },
    ],
    languages: {
      title: "Fiteny",
      items: [
        { level: "C2", name: "DALF C2", language: "Frantsay" },
        { level: "B2", name: "DELF B2", language: "Frantsay" },
        { level: "C1", name: "Advanced 1 Certificate", language: "Anglisy" },
      ],
    },
    certifications: {
      title: "Certification",
      items: [
        { date: "Febroary 2026", title: "Data visualisation", place: "Orange Digital Center" },
        { date: "Janoary 2026", title: "No-code, Bubble.io", place: "Orange Digital Center" },
      ],
    },
  },
  contact: {
    title: ["Misy toerana banga ve?", "Andao hiresaka."],
    text: "Vonona avy hatrany hiasa lavitra amin’ny fifanarahana maharitra (CDI) aho.",
    whatsapp: "Sokafy ny WhatsApp",
    cv: "Alaivo ny CV-ko",
  },
  footer: { location: "Monina eto Maorisy", top: "Miverina any ambony" },
};
