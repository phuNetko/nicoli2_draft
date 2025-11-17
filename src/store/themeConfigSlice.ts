import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ThemeState {
  isLoading: boolean;
  error: string;

}

const initialState: ThemeState = {
  isLoading: false,
  error: '',
};

const themeConfigSlice = createSlice({
  name: 'theme',
  initialState: initialState,
  reducers: {
    toggleLoading(state, { payload }: PayloadAction<boolean>) {
      state.isLoading = payload;
    },
    setError(state, { payload }: PayloadAction<string>) {
      state.error = payload;
    },
    clearError(state) {
      state.error = '';
    },
  },
});

export const { toggleLoading, setError, clearError } = themeConfigSlice.actions;

export default themeConfigSlice.reducer;
