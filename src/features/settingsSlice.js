import { createSlice } from '@reduxjs/toolkit';

export const defaultSettings = {
  theme: 'light',
  sound: true,
  displayName: '',
  defaultMethod: 'espresso',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState: defaultSettings,
  reducers: {
    updateSettings: (state, action) => ({ ...state, ...action.payload }),
  },
});

export const { updateSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
