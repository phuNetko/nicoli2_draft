import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import i18next from "../i18n";
// import i18next from 'i18next';
// import { encrypt } from '@/utils/helpers/Crypto';
import { LANGUAGES } from "../utils/constants";
export interface AuthState {
  username: string;
  token: string;
  role: "student" | "teacher" | "municipality";
  locale: LANGUAGES;
  schoolId: string;
  isLogout: boolean;
  isLogin: boolean;
  isRemember: boolean;
}

const initialState: AuthState = {
  username: "",
  token: "",
  role: "student",
  schoolId: "",
  isLogout: false,
  isLogin: false,
  isRemember: false,
  locale: LANGUAGES.KANJI,
};

const authConfigSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setUsername(state: AuthState, { payload }: PayloadAction<string>) {
      state.username = payload;
    },
    setRole(
      state: AuthState,
      { payload }: PayloadAction<"student" | "teacher">
    ) {
      state.role = payload;
    },
    setSchoolId(state: AuthState, { payload }: PayloadAction<string>) {
      state.schoolId = payload;
    },
    saveToken: (state: AuthState, { payload }: PayloadAction<string>) => {
      return {
        ...state,
        token: payload,
      };
    },
    setIsLogout: (state: AuthState, { payload }: PayloadAction<boolean>) => {
      return {
        ...state,
        isLogout: payload,
      };
    },
    setIsLogin: (state: AuthState, { payload }: PayloadAction<boolean>) => {
      return {
        ...state,
        isLogin: payload,
      };
    },
    deleteSession: (state: AuthState) => {
      return {
        ...initialState,
        role: state.role,
      };
    },
    setIsRemember: (state: AuthState, { payload }: PayloadAction<boolean>) => {
      return {
        ...state,
        isRemember: payload,
      };
    },
    toggleLocale(state, { payload }: PayloadAction<LANGUAGES>) {
      payload = payload || state.locale;
      localStorage.setItem("language", payload);
      i18next?.changeLanguage(payload);
      state.locale = payload;
    },
  },
});

export const {
  setUsername,
  setRole,
  saveToken,
  deleteSession,
  setSchoolId,
  setIsLogout,
  setIsLogin,
  toggleLocale,
} = authConfigSlice.actions;

export default authConfigSlice.reducer;
