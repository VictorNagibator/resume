import { CONTACTS, PDF } from './common.js';

const name = 'Viktor Donskoi';
const role = 'Junior Developer (C/C++, Python, Java)';

export default {
  code: 'en',
  name,
  role,
  pdf: PDF.en,

  banner: 'psql (19.1, resume edition)\nType "help" for help. Or click the commands below the terminal.',
  suggestionsLabel: 'try:',

  help: [
    ['help', 'this help'],
    ['\\d', 'list tables'],
    ['SELECT * FROM about_me;', 'who I am'],
    ['\\dx', 'my PostgreSQL extensions'],
    ['SELECT * FROM projects;', 'projects in detail'],
    ['SELECT * FROM skills;', 'skills'],
    ['SELECT * FROM education;', 'education'],
    ['SELECT * FROM languages;', 'languages'],
    ['SELECT * FROM contacts;', 'get in touch'],
    ['SELECT * FROM achievements;', 'your achievements on this site'],
    ['\\pdf', 'download the PDF'],
    ['\\lang ru', 'переключить на русский'],
    ['clear', 'clear the screen'],
  ],
  helpNote: "You can type your own SQL too. Just don't forget the WHERE ;)",

  tables: {
    about_me: 'who I am',
    projects: 'projects',
    skills: 'skills',
    education: 'education',
    languages: 'languages',
    contacts: 'contacts',
    achievements: 'your achievements',
  },

  about: [
    ['name', name],
    ['role', role],
    ['location', 'Barnaul, Russia · open to remote and relocation'],
    ['education', 'BSc in Software Engineering with honours, MSc in progress'],
    ['published', 'my extensions are on PGXN and PGEXT.CLOUD'],
    ['status', 'looking for a software developer role: backend, databases or systems'],
  ],

  extensions: {
    pg_integrity_checksums: 'data integrity verification',
    pg_achievements: 'achievements for PostgreSQL users',
    pg_scheduler: 'SQL and shell job scheduler',
  },

  projects: {
    pg_integrity_checksums: {
      what: 'An extension that verifies a replica, a restored backup or a migrated database holds exactly the same data as the source.',
      details: [
        'cell, row, table, index and database checksums in physical and logical modes',
        'logical checksums survive pg_dump/restore, VACUUM FULL, REINDEX and moves to another CPU architecture',
        'pinpoints differing rows; FNV-1a, CRC-32C, XXH3-64; parallel scanning; all 6 index types',
        'CLI for checks in CI pipelines, Docker image, online documentation',
        'CI on every supported PostgreSQL version, codecov, CodeQL, OpenSSF Best Practices badge',
      ],
    },
    throttlr: {
      what: 'An async-first distributed rate limiting library for Python services and LLM APIs.',
      details: [
        'compound limits ("10/second and 1000/day") are checked and charged atomically, all or nothing: one Redis Lua script in one round trip, using Redis server time',
        'reservations for LLM calls: reserve an estimated cost, then commit(actual) refunds or charges the difference',
        'shadow mode: decisions are logged but not enforced, to trial a new limit',
        '5 algorithms (token bucket, GCRA, sliding window/log, fixed window); Redis, Valkey, Redis Cluster; fail-open/closed, circuit breaker; FastAPI, Flask, Django',
        'property-based tests, Lua scripts checked against a Python reference; mypy --strict, CI on Python 3.10–3.14 and Redis 6.2/8, Valkey, Cluster',
      ],
    },
    pg_achievements: {
      what: 'Game achievements for PostgreSQL users: the extension watches what roles do and hands out bronze, silver, gold and platinum.',
      details: [
        '68 achievements arrive as a NOTICE right in psql, in the same session',
        'some nudge you toward database features (EXPLAIN ANALYZE, recursive CTEs, window functions, partitioning), others gently mock mistakes like an UPDATE without WHERE',
        'leaderboard and per-player statistics',
      ],
    },
    nightjar: {
      what: 'Uptime monitoring for websites and APIs: web UI, REST API, incidents, Telegram alerts and public status pages.',
      details: [
        'web instances claim due checks in PostgreSQL with FOR UPDATE SKIP LOCKED, with no coordinator, and hand them over Kafka to checkers that have no database access',
        'alert outbox: the owner is notified even if Telegram is down for a while',
        'SSRF protection, rate limits and login throttling, email confirmation, CSRF',
        'Spring Modulith, Flyway, Testcontainers, Playwright; Prometheus + Grafana; CI, CodeQL, Docker image releases',
      ],
    },
    pg_scheduler: {
      what: 'A scheduler for SQL and shell jobs that runs right inside the database.',
      details: [
        'one-off and recurring jobs, retries on failure with automatic disabling',
        'execution log: time, duration, status, error message',
        'a background worker finds due jobs and runs them on schedule',
      ],
    },
  },

  skills: [
    ['languages', 'C, C++, SQL, Java, Python'],
    ['databases', 'PostgreSQL, PostgreSQL extensions, PL/pgSQL, Redis, database design'],
    ['engineering', "OOP, SOLID, design patterns, system architecture, testing, refactoring, reading others' code"],
    ['tooling', 'Git, Linux, Bash, GitHub Actions, Docker, Spring Boot, Kafka, Testcontainers, asyncio, FastAPI, CMake, Qt, Django'],
    ['ai tools', 'Claude Code, Codex, DeepSeek Harness, AI-assisted development'],
    ['also', 'mathematical programming, teamwork'],
  ],

  education: [
    ['MSc, Software Eng.', 'AltSTU', '2026–2028', 'in progress'],
    ['BSc, Software Eng.', 'AltSTU', '2022–2026', "with honours, straight A's"],
  ],
  educationNote: 'AltSTU: Polzunov Altai State Technical University',

  languages: [
    ['Russian', 'native'],
    ['English', 'B2'],
    ['French', 'A2'],
  ],

  achievements: {
    first: 'Run your first query.',
    rtfm: 'Read the help.',
    explorer: 'Look at every resume table.',
    where: 'UPDATE without WHERE. A classic.',
    drop: 'Try to drop the candidate.',
    poly: 'Switch the language.',
    pdf: 'Download the PDF.',
    hire: 'Call hire(). The best one.',
  },

  messages: {
    languageSwitched: 'Language: English.',
    pdf: `PDF: ${PDF.en} · Russian: ${PDF.ru}`,
    hire: 'Great choice. Get in touch:',
    drop: 'Candidates are not dropped. They are hired:',
    update: "You just updated every row. Please don't do this in production.",
    insert: `Thanks. But Telegram works better: ${CONTACTS.telegram}`,
    quit: `You can't just quit a resume. But you can message me: ${CONTACTS.telegram}`,
    noTable: 'does not exist',
    syntaxHint: 'Type help to see the commands.',
  },
};
