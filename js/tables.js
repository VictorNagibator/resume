// psql-style text layout: aligned tables and expanded (\x) records.
import { hasCommandLink, visibleLength } from './markup.js';

const MIN_WRAPPED_COLUMN = 12;
const MIN_RECORD_WIDTH = 20;
const MAX_RECORD_WIDTH = 68;

export function padEnd(text, width) {
  return text + ' '.repeat(Math.max(0, width - visibleLength(text)));
}

function center(text, width) {
  const left = Math.max(0, Math.floor((width - visibleLength(text)) / 2));
  return ' '.repeat(left) + padEnd(text, width - left);
}

function maxLength(texts) {
  return Math.max(...texts.map(visibleLength));
}

function wrapText(text, width) {
  const lines = [];
  let line = '';

  for (const word of text.split(' ')) {
    const extended = line ? `${line} ${word}` : word;
    if (line && visibleLength(extended) > width) {
      lines.push(line);
      line = word;
    } else {
      line = extended;
    }
  }
  lines.push(line);

  return lines;
}

/** `columns` is the number of characters that fit on the screen. */
export function formatTable(head, rows, { columns, title }) {
  const widths = head.map((name, i) => maxLength([name, ...rows.map((row) => row[i])]));
  const last = widths.length - 1;

  // On narrow screens the last column wraps like a multi-line psql value.
  const otherColumns = widths.slice(0, last).reduce((sum, width) => sum + width, 0) + 3 * last + 2;
  const available = columns - otherColumns;
  if (widths[last] > available && available >= MIN_WRAPPED_COLUMN) widths[last] = available;

  const lines = [
    ` ${head.map((name, i) => center(name, widths[i])).join(' | ')} `,
    widths.map((width) => '-'.repeat(width + 2)).join('+'),
    ...rows.flatMap((row) => formatRow(row, widths)),
    `(${rows.length} ${rows.length === 1 ? 'row' : 'rows'})`,
  ];
  if (title) lines.unshift(center(title, otherColumns + widths[last]));

  return lines.join('\n');
}

function formatRow(row, widths) {
  const last = row.length - 1;
  const value = row[last];
  const needsWrap = visibleLength(value) > widths[last] && !hasCommandLink(value);
  const parts = needsWrap ? wrapText(value, widths[last]) : [value];

  return parts.map((part, partIndex) => {
    const cells = row.slice(0, last).map((cell, i) => padEnd(partIndex === 0 ? cell : '', widths[i]));
    const isContinued = partIndex < parts.length - 1;
    cells.push(isContinued ? `${padEnd(part, widths[last])}+` : part);
    return ` ${cells.join(' | ')}`.trimEnd();
  });
}

/** Array values are shown as bulleted lists. */
export function formatRecords(keys, records, { columns }) {
  const keyWidth = maxLength(keys);
  const valueWidth = Math.max(MIN_RECORD_WIDTH, Math.min(MAX_RECORD_WIDTH, columns - keyWidth - 5));

  return records
    .flatMap((record, i) => [
      `${`-[ RECORD ${i + 1} ]`.padEnd(keyWidth + 1, '-')}+${'-'.repeat(valueWidth + 2)}`,
      ...keys.flatMap((key) => formatField(key, record[key], keyWidth, valueWidth)),
    ])
    .join('\n');
}

function formatField(key, value, keyWidth, valueWidth) {
  const paragraphs = Array.isArray(value) ? value.map((item) => `• ${item}`) : [value];
  const parts = paragraphs.flatMap((paragraph) => wrapText(paragraph, valueWidth));

  return parts.map((part, i) => {
    const label = padEnd(i === 0 ? key : '', keyWidth);
    const isContinued = i < parts.length - 1;
    return `${label} | ${isContinued ? `${padEnd(part, valueWidth)} +` : part}`;
  });
}
