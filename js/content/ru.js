import { CONTACTS, PDF } from './common.js';

const name = 'Виктор Донской';
const role = 'Junior-разработчик (C/C++, Python, Java)';

export default {
  code: 'ru',
  name,
  role,
  pdf: PDF.ru,

  banner: 'psql (19.1, resume edition)\nВведите "help", чтобы получить справку. Или жмите на команды под терминалом.',
  suggestionsLabel: 'попробуйте:',

  help: [
    ['help', 'эта справка'],
    ['\\d', 'список таблиц'],
    ['SELECT * FROM about_me;', 'кто я'],
    ['\\dx', 'мои расширения PostgreSQL'],
    ['SELECT * FROM projects;', 'проекты подробно'],
    ['SELECT * FROM skills;', 'навыки'],
    ['SELECT * FROM education;', 'образование'],
    ['SELECT * FROM languages;', 'языки'],
    ['SELECT * FROM contacts;', 'как связаться'],
    ['SELECT * FROM achievements;', 'ваши ачивки на этом сайте'],
    ['\\pdf', 'скачать резюме в PDF'],
    ['\\lang en', 'switch to English'],
    ['clear', 'очистить экран'],
  ],
  helpNote: 'Можно писать и свой SQL. Только не забывайте WHERE ;)',

  tables: {
    about_me: 'кто я',
    projects: 'проекты',
    skills: 'навыки',
    education: 'образование',
    languages: 'языки',
    contacts: 'контакты',
    achievements: 'ваши ачивки',
  },

  about: [
    ['name', name],
    ['role', role],
    ['location', 'Барнаул · удалёнка или переезд'],
    ['education', 'бакалавр ПИ с отличием (АлтГТУ), магистратура'],
    ['published', 'расширения опубликованы в PGXN и PGEXT.CLOUD'],
    ['status', 'ищу работу разработчиком: backend, СУБД или системная разработка'],
  ],

  extensions: {
    pg_integrity_checksums: 'проверка целостности данных',
    pg_achievements: 'ачивки для пользователей PostgreSQL',
    pg_scheduler: 'планировщик SQL- и shell-задач',
  },

  projects: {
    pg_integrity_checksums: {
      what: 'Расширение, которое проверяет, что реплика, восстановленный бэкап или мигрированная база содержит в точности те же данные, что исходная.',
      details: [
        'контрольные суммы ячейки, строки, таблицы, индекса и всей БД в физическом и логическом режимах',
        'логические суммы не меняются после pg_dump/restore, VACUUM FULL, REINDEX и переезда на другую архитектуру CPU',
        'находит отличающиеся строки; FNV-1a, CRC-32C, XXH3-64; параллельное сканирование; все 6 типов индексов',
        'CLI для проверки в CI-пайплайнах, Docker-образ, онлайн-документация',
        'CI на всех версиях PostgreSQL, codecov, CodeQL, бейдж OpenSSF Best Practices',
      ],
    },
    throttlr: {
      what: 'Асинхронная библиотека распределённого rate limiting для Python-сервисов и LLM-API.',
      details: [
        'составные лимиты («10/сек и 1000/день») проверяются и списываются атомарно, всё или ничего: один Lua-скрипт в Redis за один round trip, время берётся с сервера Redis',
        'учёт стоимости LLM-запросов: сначала списывается оценка, а после ответа commit(actual) возвращает или доплачивает разницу',
        'shadow mode: решения логируются, но не применяются, чтобы обкатать новый лимит',
        '5 алгоритмов (token bucket, GCRA, sliding window/log, fixed window); Redis, Valkey, Redis Cluster; fail-open/closed, circuit breaker; FastAPI, Flask, Django',
        'property-based тесты, сверка Lua-скриптов с эталоном на Python; mypy --strict, CI на Python 3.10–3.14 и Redis 6.2/8, Valkey, Cluster',
      ],
    },
    pg_achievements: {
      what: 'Игровые ачивки для пользователей PostgreSQL: расширение следит за действиями ролей и выдаёт бронзу, серебро, золото и платину.',
      details: [
        '68 достижений приходят как NOTICE прямо в psql, в той же сессии',
        'одни подталкивают к возможностям СУБД (EXPLAIN ANALYZE, рекурсивные CTE, оконные функции, партиционирование), другие беззлобно высмеивают ошибки вроде UPDATE без WHERE',
        'лидерборд и статистика по игрокам',
      ],
    },
    nightjar: {
      what: 'Сервис мониторинга доступности сайтов и API: веб-интерфейс, REST API, инциденты, алерты в Telegram и публичные статус-страницы.',
      details: [
        'экземпляры сервиса сами, без отдельного координатора, делят проверки между собой через FOR UPDATE SKIP LOCKED в PostgreSQL и передают их по Kafka исполнителям, у которых нет доступа к БД',
        'outbox для алертов: уведомление доходит, даже если Telegram какое-то время недоступен',
        'защита от SSRF, лимиты запросов и троттлинг входа, подтверждение email, CSRF',
        'Spring Modulith, Flyway, Testcontainers, Playwright; Prometheus + Grafana; CI, CodeQL, релизы Docker-образов',
      ],
    },
    pg_scheduler: {
      what: 'Планировщик SQL- и shell-задач, который работает прямо внутри базы.',
      details: [
        'разовые и периодические задачи, повторы при ошибках с автоотключением',
        'журнал запусков: время, длительность, статус, текст ошибки',
        'фоновый процесс (background worker) сам находит и запускает задачи по расписанию',
      ],
    },
  },

  skills: [
    ['languages', 'C, C++, SQL, Java, Python'],
    ['databases', 'PostgreSQL, расширения PostgreSQL, PL/pgSQL, Redis, проектирование БД'],
    ['engineering', 'ООП, SOLID, паттерны проектирования, системная архитектура, тестирование, рефакторинг, чтение чужого кода'],
    ['tooling', 'Git, Linux, Bash, GitHub Actions, Docker, Spring Boot, Kafka, Testcontainers, asyncio, FastAPI, CMake, Qt, Django'],
    ['ai tools', 'Claude Code, Codex, DeepSeek Harness, AI-assisted разработка'],
    ['also', 'математическое программирование, работа в команде'],
  ],

  education: [
    ['Магистратура, ПИ', 'АлтГТУ', '2026–2028', 'в процессе'],
    ['Бакалавриат, ПИ', 'АлтГТУ', '2022–2026', 'с отличием, все «отлично»'],
  ],
  educationNote: 'ПИ — программная инженерия; АлтГТУ им. И. И. Ползунова',

  languages: [
    ['русский', 'родной'],
    ['английский', 'B2'],
    ['французский', 'A2'],
  ],

  achievements: {
    first: 'Выполнить первый запрос.',
    rtfm: 'Прочитать справку.',
    explorer: 'Посмотреть все таблицы резюме.',
    where: 'UPDATE без WHERE. Классика.',
    drop: 'Попытаться удалить кандидата.',
    poly: 'Переключить язык.',
    pdf: 'Скачать PDF.',
    hire: 'Вызвать hire(). Лучшая ачивка.',
  },

  messages: {
    languageSwitched: 'Язык: русский.',
    pdf: `PDF: ${PDF.ru} · English: ${PDF.en}`,
    hire: 'Отличный выбор. Напишите мне:',
    drop: 'Кандидатов не удаляют. Их нанимают:',
    update: 'Вы обновили все строки. На проде за такое бьют.',
    insert: `Спасибо. Но лучше напишите в Telegram: ${CONTACTS.telegram}`,
    quit: `Нельзя просто так выйти из резюме. Но можно написать мне: ${CONTACTS.telegram}`,
    noTable: 'не существует',
    syntaxHint: 'Введите help, чтобы увидеть список команд.',
  },
};
