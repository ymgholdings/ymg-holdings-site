export type Company = {
  id: string;
  number: string;
  name: string;
  shortName: string;
  descriptor: string;
  description: string;
  focus: string[];
  url?: string;
  status?: string;
};

export const companies: Company[] = [
  {
    id: "knightsbridge",
    number: "01",
    name: "Knightsbridge Publishers",
    shortName: "Knightsbridge",
    descriptor: "Publishing · Research · Digital products",
    description: "An independent, full-service publishing house spanning governance and public-interest research, academic and general nonfiction, fiction, and children’s books. Knightsbridge also develops and manages the group’s publishing-led digital products.",
    focus: ["Full-service publishing", "Governance & research", "Products & applications"],
    url: "https://knightsbridge.press/",
  },
  {
    id: "exnovo",
    number: "02",
    name: "ExNovo Solutions Ltd Co.",
    shortName: "ExNovo",
    descriptor: "Defense · Intelligence · Applied technology",
    description: "An applied-solutions company serving defense and intelligence communities. Its public work connects technology, applications, and practical insight across complex operational environments.",
    focus: ["Autonomous & hybrid threats", "Human performance", "Application development & AI integration"],
    url: "https://exnovoworldwide.com/",
  },
  {
    id: "allotrope",
    number: "03",
    name: "Allotrope Sciences Ltd Co.",
    shortName: "Allotrope",
    descriptor: "Applied research · National security · Bioengineering",
    description: "An applied-research company focused on national security and bioengineering. Allotrope extends the group’s commitment to consequential research into scientific and technical domains.",
    focus: ["Applied research", "National security", "Bioengineering"],
    status: "Company website forthcoming",
  },
  {
    id: "aero",
    number: "04",
    name: "Aero Contractors Limited",
    shortName: "Aero",
    descriptor: "YMG Holdings operating company",
    description: "Aero Contractors Limited is part of the YMG Holdings group. Group-level inquiries concerning Aero can be directed through YMG while its public company profile is being finalized.",
    focus: ["Operating company", "Group inquiries via YMG"],
    status: "Company website forthcoming",
  },
];

export const products = [
  {
    name: "Brightline Guides",
    description: "Referenced guides and practical learning resources designed to turn verified knowledge into action.",
    url: "https://www.brightlineguides.com/",
  },
  {
    name: "KnowMe.digital",
    description: "A private, guided family archive for preserving life stories through voice, video, photographs, and writing.",
    url: "https://www.knowme.digital/",
  },
  {
    name: "Tap",
    description: "A Knightsbridge-managed application currently in development.",
  },
];
