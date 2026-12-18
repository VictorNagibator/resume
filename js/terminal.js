import { renderMarkup } from './markup.js';

const PROMPT = 'resume=# ';
const SCREEN_PADDING = 34;
const SCROLL_MARGIN = 12;

// Typing animation, in milliseconds.
const TYPING_DURATION = 600;
const MIN_KEY_DELAY = 8;
const MAX_KEY_DELAY = 28;

/** The terminal widget: output, command line, history and Tab completion. */
export class Terminal {
  #screen = document.getElementById('screen');
  #output = document.getElementById('output');
  #input = document.getElementById('input');

  #onCommand;
  #completions;
  #history = [];
  #historyPosition = 0;
  #isTyping = false;
  #lastEcho = null;
  #charWidth = 0;

  constructor({ onCommand, completions }) {
    this.#onCommand = onCommand;
    this.#completions = completions;

    this.#input.addEventListener('keydown', (event) => this.#handleKey(event));
    this.#output.addEventListener('click', (event) => {
      const link = event.target.closest('.command-link');
      if (link) this.type(link.dataset.command);
    });
    this.#screen.addEventListener('click', () => {
      // Keep the selection when the visitor is copying text.
      if (!window.getSelection().toString()) this.#focus();
    });
  }

  /** How many characters fit in one line. */
  get columns() {
    this.#charWidth ||= this.#measureCharWidth();
    return Math.floor((this.#screen.clientWidth - SCREEN_PADDING) / this.#charWidth);
  }

  print(text, ...classes) {
    this.#appendLine(classes).append(renderMarkup(text));
  }

  /** Prints server messages line by line, coloured by severity. */
  printMessages(text) {
    for (const line of text.split('\n')) {
      this.print(line, ...messageClasses(line));
    }
  }

  printGap() {
    const gap = document.createElement('div');
    gap.className = 'gap';
    this.#output.append(gap);
  }

  clear() {
    this.#output.replaceChildren();
    this.#lastEcho = null;
  }

  /** Types a command in as if by hand, then runs it. */
  async type(command) {
    if (this.#isTyping) return;
    this.#isTyping = true;

    const delay = Math.max(MIN_KEY_DELAY, Math.min(MAX_KEY_DELAY, TYPING_DURATION / command.length));
    for (let length = 0; length <= command.length; length++) {
      this.#input.value = command.slice(0, length);
      await sleep(delay);
    }

    this.#input.value = '';
    this.#run(command);
    this.#isTyping = false;
    this.#focus();
  }

  #run(line) {
    this.#echo(line);

    const command = line.trim();
    if (command) {
      this.#history.push(command);
      this.#historyPosition = this.#history.length;
      this.#onCommand(command);
      this.printGap();
    }

    this.#scrollToLastCommand();
  }

  #echo(line) {
    const prompt = document.createElement('span');
    prompt.className = 'prompt';
    prompt.textContent = PROMPT;

    this.#lastEcho = this.#appendLine(['wrap']);
    this.#lastEcho.append(prompt, line);
  }

  #appendLine(classes) {
    const line = document.createElement('pre');
    line.classList.add('line', ...classes);
    this.#output.append(line);
    return line;
  }

  #scrollToLastCommand() {
    const bottom = this.#screen.scrollHeight - this.#screen.clientHeight;
    this.#screen.scrollTop = this.#lastEcho
      ? Math.min(bottom, this.#lastEcho.offsetTop - SCROLL_MARGIN)
      : bottom;
  }

  #focus() {
    this.#input.focus({ preventScroll: true });
  }

  #measureCharWidth() {
    const sample = document.createElement('span');
    sample.className = 'line';
    sample.style.visibility = 'hidden';
    sample.textContent = 'x'.repeat(100);

    this.#output.append(sample);
    const width = sample.getBoundingClientRect().width / 100;
    sample.remove();

    return width || 8;
  }

  #handleKey(event) {
    if (this.#isTyping) {
      event.preventDefault();
      return;
    }

    if (event.key === 'Enter') {
      const line = this.#input.value;
      this.#input.value = '';
      this.#run(line);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.#moveInHistory(-1);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.#moveInHistory(1);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      this.#complete();
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      this.clear();
    }
  }

  #moveInHistory(step) {
    const position = this.#historyPosition + step;
    if (position < 0 || position > this.#history.length) return;
    this.#historyPosition = position;
    this.#input.value = this.#history[position] ?? '';
  }

  #complete() {
    const value = this.#input.value;
    if (!value) return;

    const word = value.split(/\s+/).pop();
    const matches = this.#completions.filter(
      (option) => startsWithIgnoreCase(option, value) || (word && startsWithIgnoreCase(option, word)),
    );

    if (matches.length === 1) {
      const [match] = matches;
      const typed = startsWithIgnoreCase(match, value) ? value : word;
      this.#input.value = value.slice(0, value.length - typed.length) + match;
    } else if (matches.length > 1) {
      this.#echo(value);
      this.print(matches.join('   '), 'dim', 'wrap');
      this.#scrollToLastCommand();
    }
  }
}

function messageClasses(line) {
  if (line.startsWith('ERROR')) return ['error'];
  // Nine spaces continue the previous NOTICE.
  if (/^(NOTICE|HINT| {9}\S)/.test(line)) return ['notice'];
  return [];
}

function startsWithIgnoreCase(text, prefix) {
  return text.toLowerCase().startsWith(prefix.toLowerCase());
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
