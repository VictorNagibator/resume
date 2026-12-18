import { load, save } from './storage.js';

export const ACHIEVEMENTS = [
  { id: 'first', tier: 'BRONZE', points: 10, title: 'Hello, World' },
  { id: 'rtfm', tier: 'BRONZE', points: 10, title: 'RTFM' },
  { id: 'poly', tier: 'BRONZE', points: 10, title: 'Polyglot' },
  { id: 'pdf', tier: 'BRONZE', points: 10, title: 'Old School' },
  { id: 'drop', tier: 'SILVER', points: 25, title: 'Nice Try' },
  { id: 'explorer', tier: 'GOLD', points: 50, title: 'Data Explorer' },
  { id: 'where', tier: 'GOLD', points: 50, title: 'Forgot WHERE' },
  { id: 'hire', tier: 'PLATINUM', points: 300, title: "Recruiter's Choice" },
];

/** What the visitor has unlocked and viewed, remembered between visits. */
export class Progress {
  #unlocked = load('ach', {});
  #viewedTables = load('seen', {});

  isUnlocked(id) {
    return Boolean(this.#unlocked[id]);
  }

  /** Returns the achievement, or null if it was already unlocked. */
  unlock(id) {
    if (this.isUnlocked(id)) return null;
    this.#unlocked[id] = 1;
    save('ach', this.#unlocked);
    return ACHIEVEMENTS.find((achievement) => achievement.id === id);
  }

  markViewed(table) {
    this.#viewedTables[table] = 1;
    save('seen', this.#viewedTables);
  }

  hasViewedAll(tables) {
    return tables.every((table) => this.#viewedTables[table]);
  }

  get count() {
    return this.#achieved.length;
  }

  get score() {
    return this.#achieved.reduce((sum, { points }) => sum + points, 0);
  }

  get #achieved() {
    return ACHIEVEMENTS.filter(({ id }) => this.isUnlocked(id));
  }
}
