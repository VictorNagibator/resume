// Facts that are the same in every language. Translations live in ru.js and en.js.

export const PDF = {
  ru: 'Donskoi_Viktor_CV_RU.pdf',
  en: 'Donskoi_Viktor_CV_EN.pdf',
};

export const CONTACTS = {
  telegram: 'https://t.me/VictorNagibator',
  email: 'mailto:vityadonskoy2004@gmail.com',
  github: 'https://github.com/VictorNagibator',
  linkedin: 'https://www.linkedin.com/in/viktor-donskoi-a7b017428',
};

export const EXTENSIONS = [
  { name: 'pg_integrity_checksums', versions: '12–19' },
  { name: 'pg_achievements', versions: '16–19' },
  { name: 'pg_scheduler', versions: '14–18' },
];

export const PROJECTS = [
  {
    name: 'pg_integrity_checksums',
    lang: 'C',
    published: 'PGXN, PGEXT.CLOUD',
    link: `${CONTACTS.github}/pg_integrity_checksums`,
  },
  {
    name: 'throttlr',
    lang: 'Python, asyncio, Redis + Lua',
    published: 'PyPI',
    link: `${CONTACTS.github}/throttlr`,
  },
  {
    name: 'pg_achievements',
    lang: 'C',
    published: 'PGXN, PGEXT.CLOUD',
    link: `${CONTACTS.github}/pg_achievements`,
  },
  {
    name: 'nightjar',
    lang: 'Java 25, Spring Boot',
    published: 'GitHub',
    link: `${CONTACTS.github}/nightjar`,
  },
  {
    name: 'pg_scheduler',
    lang: 'C',
    published: 'GitHub',
    link: `${CONTACTS.github}/pg_scheduler`,
  },
];
