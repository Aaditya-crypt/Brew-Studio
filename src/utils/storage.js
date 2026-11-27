// LocalStorage can throw (private mode, quota), so every access is guarded.
export const KEYS = {
  history: 'brewstudio:history',
  settings: 'brewstudio:settings',
  timer: 'brewstudio:timer',
};

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The app keeps working in memory if storage is unavailable.
  }
}
