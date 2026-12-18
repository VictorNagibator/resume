// Terminal output is plain text. Clickable commands are wrapped in control
// characters, which take no space when columns are aligned.
const COMMAND_START = '\u0001';
const COMMAND_END = '\u0002';

const LINK_PATTERN = new RegExp(
  [
    `${COMMAND_START}(?<command>[^${COMMAND_END}]*)${COMMAND_END}`,
    '(?<url>https?://[^\\s|]+[^\\s|.,)])',
    'mailto:(?<email>[^\\s|]+)',
    '(?<file>Donskoi_Viktor_CV_(?:RU|EN)\\.pdf)',
  ].join('|'),
  'g',
);

export function commandLink(command) {
  return COMMAND_START + command + COMMAND_END;
}

export function hasCommandLink(text) {
  return text.includes(COMMAND_START);
}

export function visibleLength(text) {
  return [...text.replaceAll(COMMAND_START, '').replaceAll(COMMAND_END, '')].length;
}

/** Turns output text into DOM nodes, making commands, URLs, emails and PDFs clickable. */
export function renderMarkup(text) {
  const fragment = document.createDocumentFragment();
  let position = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    fragment.append(text.slice(position, match.index), createLink(match.groups));
    position = match.index + match[0].length;
  }
  fragment.append(text.slice(position));

  return fragment;
}

function createLink({ command, url, email, file }) {
  const link = document.createElement('a');
  link.textContent = command ?? url ?? email ?? file;

  if (command) {
    link.className = 'command-link';
    link.dataset.command = command;
  } else if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
  } else if (email) {
    link.href = `mailto:${email}`;
  } else {
    link.href = file;
    link.download = '';
  }

  return link;
}
