import data from "./portfolio.json";

// Everything on the page comes from portfolio.json. Edit that file, not the components.
export interface Project { title: string; tag: string; year: string; description: string; stack: string[]; link: string; image: string }
export interface Portfolio {
  name: string; brand: string; headline: string[]; roles: string[]; intro: string; tagline: string[]; signature: string;
  media: { heroVideo: string; heroPoster?: string; heroVideoLoop?: boolean; heroImage: string; photo: string; resume: string };
  about: { title: string; paragraphs: string[]; facts: { label: string; value: string }[] };
  projects: Project[];
  skills: { group: string; items: string[] }[];
  experience: { period: string; role: string; place: string; points: string[] }[];
  contact: { heading: string[]; text: string; email: string; links: { label: string; url: string }[] };
}
export const P = data as Portfolio;

const ORDER = ["about", P.projects.length && "work", P.skills.length && "skills", P.experience.length && "journey", "contact"].filter(Boolean);
/** "01", "02"... for the sections that are shown, so hiding one keeps the numbering clean. */
export const num = (id: string) => String(ORDER.indexOf(id) + 1).padStart(2, "0");
