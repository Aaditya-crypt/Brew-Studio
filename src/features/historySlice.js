import { createSlice } from '@reduxjs/toolkit';

const historySlice = createSlice({
  name: 'history',
  initialState: [],
  reducers: {
    addSession: (state, action) => {
      if (!state.some((s) => s.id === action.payload.id)) state.unshift(action.payload);
    },
    deleteSession: (state, action) => state.filter((s) => s.id !== action.payload),
    clearHistory: () => [],
  },
});

export const { addSession, deleteSession, clearHistory } = historySlice.actions;
export default historySlice.reducer;
