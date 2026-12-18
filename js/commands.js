import { ACHIEVEMENTS } from './achievements.js';
import { CONTACTS, EXTENSIONS, PROJECTS } from './content/common.js';
import { commandLink } from './markup.js';
import { formatRecords, formatTable, padEnd } from './tables.js';

const PROJECT_FIELDS = ['name', 'lang', 'what', 'details', 'published', 'link'];

/* Tables available to SELECT */

const RESUME_TABLES = {
  about_me(app) {
    printTable(app, ['field', 'value'], app.locale.about);
  },

  projects({ terminal, locale }) {
    const records = PROJECTS.map((project) => ({ ...project, ...locale.projects[project.name] }));
    terminal.print(formatRecords(PROJECT_FIELDS, records, { columns: terminal.columns }));
  },

  skills(app) {
    printTable(app, ['category', 'skills'], app.locale.skills);
  },

  education(app) {
    printTable(app, ['degree', 'university', 'years', 'note'], app.locale.education);
    app.terminal.print(app.locale.educationNote, 'dim', 'wrap');
  },

  languages(app) {
    printTable(app, ['language', 'level'], app.locale.languages);
  },

  contacts(app) {
    printTable(app, ['channel', 'value'], [...Object.entries(CONTACTS), ['pdf', commandLink('\\pdf')]]);
  },
};

const RESUME_TABLE_NAMES = Object.keys(RESUME_TABLES);
const TABLE_NAMES = [...RESUME_TABLE_NAMES, 'achievements'];

const TABLE_ALIASES = new Map([
  ['about', 'about_me'],
  ['me', 'about_me'],
  ['project', 'projects'],
  ['language', 'languages'],
  ['contact', 'contacts'],
  ['pg_extension', 'extensions'],
]);

/* Shortcuts shown to the visitor */

export const SUGGESTIONS = [
  suggestTable('about_me'),
  { label: '\\dx', command: '\\dx' },
  ...TABLE_NAMES.filter((table) => table !== 'about_me').map(suggestTable),
  { label: 'help', command: 'help' },
];

export const COMPLETIONS = [
  'SELECT * FROM ',
  ...TABLE_NAMES.map((table) => `${table};`),
  'help',
  'clear',
  '\\dx',
  '\\d',
  '\\pdf',
  '\\lang ru',
  '\\lang en',
  "SELECT hire('viktor');",
];

function suggestTable(table) {
  return { label: table, command: `SELECT * FROM ${table};` };
}

/* Commands. Patterns see lower-cased input with single spaces and no trailing
   semicolon; the first match wins, so the order matters. */

const COMMANDS = [
  [/^(help|помощь|\?|\\\?|\\h)$/, showHelp],
  [/^(clear|cls|\\! clear)$/, ({ terminal }) => terminal.clear()],
  [/^\\dt?\+?$/, listTables],
  [/^\\dx\+?$/, listExtensions],
  [/^\\l$/, listDatabases],
  [/^\\?pdf$/, downloadPdf],
  [/^\\lang (ru|en)$/, switchLanguage],
  [/^set lang(?:uage)?\s*(?:=|to)\s*'?(ru|en)'?$/, switchLanguage],
  [/^\\lang$/, ({ terminal }) => terminal.print('\\lang ru | \\lang en')],
  [/^(\\q|exit|quit)$/, ({ terminal, locale }) => terminal.print(locale.messages.quit, 'wrap')],
  [/^\\conninfo$/, showConnection],
  [/^select version ?\( ?\)$/, selectVersion],
  [/^select 1$/, (app) => printTable(app, ['?column?'], [['1']])],
  [/^select now ?\( ?\)$/, selectNow],
  [/\bhire\b/, hire],
  [/^(?:select|table) (?:.+? from )?([a-z_.]+)( where\b.*)?( order\b.*)?( limit\b.*)?$/, selectFrom],
  [/^update\b/, updateRows],
  [/^(drop|truncate)\b/, dropObject],
  [/^delete\b/, deleteRows],
  [/^insert\b/, ({ terminal, locale }) => terminal.printMessages(`INSERT 0 1\nNOTICE:  ${locale.messages.insert}`)],
  [/^(begin|commit|rollback)$/, ({ terminal }, [keyword]) => terminal.print(keyword.toUpperCase())],
];

export function execute(command, app) {
  const statement = command.replace(/;+\s*$/, '').trim();
  const normalized = statement.toLowerCase().replace(/\s+/g, ' ');

  for (const [pattern, run] of COMMANDS) {
    const match = normalized.match(pattern);
    if (match) {
      run(app, match);
      return;
    }
  }

  reportSyntaxError(app, statement);
}

/* psql commands */

function showHelp(app) {
  const { terminal, locale } = app;
  const width = Math.max(...locale.help.map(([command]) => command.length));
  const lines = locale.help.map(
    ([command, description]) => `  ${padEnd(commandLink(command), width)}   -- ${description}`,
  );
  terminal.print(lines.join('\n'));
  terminal.print(locale.helpNote, 'dim', 'wrap');
  app.unlock('rtfm');
}

function listTables(app) {
  const rows = TABLE_NAMES.map((table) => ['resume', commandLink(table), 'table', app.locale.tables[table]]);
  printTable(app, ['Schema', 'Name', 'Type', 'Description'], rows, 'List of relations');
}

function listExtensions(app) {
  const rows = EXTENSIONS.map(({ name, versions }) => [name, versions, app.locale.extensions[name]]);
  printTable(app, ['Name', 'PostgreSQL', 'Description'], rows, 'List of installed extensions');
  app.terminal.print(`-- ${commandLink('SELECT * FROM projects;')}`, 'dim');
}

function listDatabases(app) {
  printTable(app, ['Name', 'Owner', 'Encoding'], [['resume', 'viktor', 'UTF8']], 'List of databases');
}

function showConnection({ terminal }) {
  terminal.print(
    'You are connected to database "resume" as user "recruiter" via socket in "/var/run/hope".',
    'wrap',
  );
}

function downloadPdf(app) {
  const { terminal, locale } = app;
  terminal.print(locale.messages.pdf, 'wrap');

  const link = document.createElement('a');
  link.href = locale.pdf;
  link.download = locale.pdf;
  link.click();

  app.unlock('pdf');
}

function switchLanguage(app, [, code]) {
  const isChanged = code !== app.locale.code;
  app.setLanguage(code);
  app.terminal.print(app.locale.messages.languageSwitched);

  if (isChanged) {
    app.unlock('poly');
    app.terminal.printGap();
    showResumeTable(app, 'about_me');
  }
}

/* SQL */

function selectVersion(app) {
  const version = 'PostgreSQL 19.1 (Viktor edition) on x86_64-pc-linux-gnu, compiled with love';
  printTable(app, ['version'], [[version]]);
}

function selectNow(app) {
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
  printTable(app, ['now'], [[`${timestamp}+00 (a good time to hire)`]]);
}

function selectFrom(app, [, relation]) {
  const name = relation.replace(/^(resume|public)\./, '');
  const table = TABLE_ALIASES.get(name) ?? name;

  if (RESUME_TABLE_NAMES.includes(table)) {
    showResumeTable(app, table);
  } else if (table === 'achievements') {
    showAchievements(app);
  } else if (table === 'extensions') {
    listExtensions(app);
  } else {
    const { noTable, syntaxHint } = app.locale.messages;
    app.terminal.print(`ERROR:  relation "${name}" ${noTable}\nHINT:  ${syntaxHint}`, 'error', 'wrap');
  }
}

function showResumeTable(app, table) {
  RESUME_TABLES[table](app);
  app.progress.markViewed(table);
  if (app.progress.hasViewedAll(RESUME_TABLE_NAMES)) app.unlock('explorer');
}

function showAchievements(app) {
  const { terminal, locale, progress } = app;
  const rows = ACHIEVEMENTS.map(({ id, tier, title }) => {
    const isUnlocked = progress.isUnlocked(id);
    return [isUnlocked ? tier.toLowerCase() : 'locked', isUnlocked ? title : '???', locale.achievements[id]];
  });
  printTable(app, ['tier', 'achievement', 'how to unlock'], rows);
  terminal.print(`Total score: ${progress.score}`, 'notice');
}

function hire(app) {
  const indent = ' '.repeat('NOTICE:  '.length);
  app.terminal.printMessages(
    [`NOTICE:  ${app.locale.messages.hire}`, indent + CONTACTS.telegram, indent + CONTACTS.email].join('\n'),
  );
  app.unlock('hire');
}

function updateRows(app, { input }) {
  if (hasWhere(input)) {
    app.terminal.print('UPDATE 0');
    return;
  }
  app.terminal.print('UPDATE 1042');
  app.terminal.print(`HINT:  ${app.locale.messages.update}`, 'notice', 'wrap');
  app.unlock('where');
}

function dropObject(app) {
  app.terminal.printMessages(
    `ERROR:  must be owner of candidate viktor\nHINT:  ${app.locale.messages.drop} SELECT hire('viktor');`,
  );
  app.unlock('drop');
}

function deleteRows(app, { input }) {
  app.terminal.printMessages('ERROR:  cannot delete from table "skills": skills are append-only');
  if (!hasWhere(input)) app.unlock('where');
}

function reportSyntaxError({ terminal, locale }, statement) {
  const [token] = statement.split(/\s+/);
  terminal.print(
    [
      `ERROR:  syntax error at or near "${token}"`,
      `LINE 1: ${statement}`,
      '        ^',
      `HINT:  ${locale.messages.syntaxHint}`,
    ].join('\n'),
    'error',
    'wrap',
  );
}

/* Helpers */

function printTable({ terminal }, head, rows, title) {
  terminal.print(formatTable(head, rows, { columns: terminal.columns, title }));
}

function hasWhere(statement) {
  return /\bwhere\b/.test(statement);
}
