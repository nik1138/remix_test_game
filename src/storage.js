// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'remix-test-game-theme',
  language: 'remix-test-game-language',
  questionMode: 'remix-test-game-question-mode',
  questionTopics: 'remix-test-game-question-topics',
  gameMode: 'remix-test-game-game-mode',
  timer: 'remix-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
