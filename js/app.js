import { ACHIEVEMENTS, Progress } from './achievements.js';
import { COMPLETIONS, SUGGESTIONS, execute } from './commands.js';
import en from './content/en.js';
import ru from './content/ru.js';
import { load, save } from './storage.js';
import { Terminal } from './terminal.js';

const LOCALES = { ru, en };
const START_DELAY = 400;

/** Ties the page together; commands receive it as their context. */
export class App {
  progress = new Progress();
  locale = LOCALES[detectLanguage()];
  terminal = new Terminal({
    completions: COMPLETIONS,
    onCommand: (command) => {
      this.unlock('first');
      execute(command, this);
    },
  });

  #name = document.getElementById('profile-name');
  #role = document.getElementById('profile-role');
  #pdfLink = document.getElementById('pdf-link');
  #langButtons = document.querySelectorAll('[data-lang]');
  #score = document.getElementById('score');
  #suggestionsLabel = document.getElementById('suggestions-label');

  start() {
    this.#bindHeader();
    this.#createSuggestions();
    this.#renderLocale();

    this.terminal.print(this.locale.banner, 'dim', 'wrap');
    this.terminal.printGap();
    setTimeout(() => this.terminal.type('SELECT * FROM about_me;'), START_DELAY);
  }

  setLanguage(code) {
    this.locale = LOCALES[code];
    save('lang', code);
    this.#renderLocale();
  }

  unlock(id) {
    const achievement = this.progress.unlock(id);
    if (!achievement) return;

    const { tier, title, points } = achievement;
    const description = this.locale.achievements[id];
    this.terminal.print(`NOTICE:  [${tier}] Achievement unlocked: ${title} (+${points})`, 'notice', 'wrap');
    this.terminal.print(`DETAIL:  ${description} Total score: ${this.progress.score}.`, 'notice', 'wrap');
    this.#renderScore();
  }

  #bindHeader() {
    for (const button of this.#langButtons) {
      button.addEventListener('click', () => {
        const { lang } = button.dataset;
        if (lang !== this.locale.code) this.terminal.type(`\\lang ${lang}`);
      });
    }
    this.#pdfLink.addEventListener('click', () => this.unlock('pdf'));
  }

  #createSuggestions() {
    const buttons = SUGGESTIONS.map(({ label, command }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'suggestion';
      button.textContent = label;
      button.title = command;
      button.addEventListener('click', () => this.terminal.type(command));
      return button;
    });
    this.#suggestionsLabel.after(...buttons);
  }

  #renderLocale() {
    const { code, name, role, pdf, suggestionsLabel } = this.locale;

    document.documentElement.lang = code;
    this.#name.textContent = name;
    this.#role.textContent = role;
    this.#pdfLink.href = pdf;
    this.#pdfLink.download = pdf;
    this.#suggestionsLabel.textContent = suggestionsLabel;
    for (const button of this.#langButtons) {
      button.classList.toggle('active', button.dataset.lang === code);
    }
    this.#renderScore();
  }

  #renderScore() {
    const { count, score } = this.progress;
    this.#score.textContent = count ? `${count}/${ACHIEVEMENTS.length} · score ${score}` : '';
  }
}

/** ?lang= wins over the saved choice, which wins over the browser language. */
function detectLanguage() {
  const fromUrl = new URLSearchParams(location.search).get('lang')?.toLowerCase();
  const fromBrowser = navigator.language.toLowerCase().startsWith('ru') ? 'ru' : 'en';
  return [fromUrl, load('lang', null), fromBrowser].find((code) => Object.hasOwn(LOCALES, code));
}
