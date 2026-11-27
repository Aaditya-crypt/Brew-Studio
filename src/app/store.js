import { configureStore } from '@reduxjs/toolkit';
import timer, { createTimer } from '../features/timerSlice';
import settings, { defaultSettings } from '../features/settingsSlice';
import history from '../features/historySlice';
import { KEYS, load, save } from '../utils/storage';

const savedSettings = { ...defaultSettings, ...load(KEYS.settings, {}) };
const savedHistory = load(KEYS.history, []);
const savedTimer = load(KEYS.timer, null);
const isActive = savedTimer?.status === 'running' || savedTimer?.status === 'paused';

export const store = configureStore({
  reducer: { timer, settings, history },
  preloadedState: {
    settings: savedSettings,
    history: Array.isArray(savedHistory) ? savedHistory : [],
    // An active brew survives a refresh; otherwise start with the default method.
    timer: isActive ? savedTimer : createTimer(savedSettings.defaultMethod),
  },
});

let previous = store.getState();
store.subscribe(() => {
  const next = store.getState();
  if (next.settings !== previous.settings) save(KEYS.settings, next.settings);
  if (next.history !== previous.history) save(KEYS.history, next.history);
  // Ticks only change remainingMs, which endsAt already covers, so skip them.
  if (next.timer.status !== previous.timer.status || next.timer.methodId !== previous.timer.methodId) {
    save(KEYS.timer, next.timer);
  }
  previous = next;
});
