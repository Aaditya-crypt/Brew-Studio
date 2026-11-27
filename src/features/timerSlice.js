import { createSlice } from '@reduxjs/toolkit';
import { getPreset } from '../data/presets';

// status: idle | running | paused | done
// While running, endsAt (a timestamp) is the source of truth for time left.
export const createTimer = (methodId) => {
  const durationMs = getPreset(methodId).duration * 1000;
  return { methodId: getPreset(methodId).id, status: 'idle', durationMs, remainingMs: durationMs, endsAt: null };
};

const timerSlice = createSlice({
  name: 'timer',
  initialState: createTimer('espresso'),
  reducers: {
    selectMethod: (state, action) => createTimer(action.payload),
    // Date.now() is passed in by the caller so reducers stay pure.
    start: (state, { payload: now }) => {
      if (state.status === 'running') return;
      if (state.status === 'done') state.remainingMs = state.durationMs;
      state.status = 'running';
      state.endsAt = now + state.remainingMs;
    },
    pause: (state, { payload: now }) => {
      if (state.status !== 'running') return;
      state.remainingMs = Math.max(0, state.endsAt - now);
      state.status = 'paused';
      state.endsAt = null;
    },
    tick: (state, { payload: now }) => {
      if (state.status === 'running') state.remainingMs = Math.max(0, state.endsAt - now);
    },
    complete: (state) => {
      state.status = 'done';
      state.remainingMs = 0;
      state.endsAt = null;
    },
    reset: (state) => createTimer(state.methodId),
  },
});

export const { selectMethod, start, pause, tick, complete, reset } = timerSlice.actions;
export default timerSlice.reducer;
