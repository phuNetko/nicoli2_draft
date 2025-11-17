import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from 'redux-persist';

import storage from 'redux-persist/lib/storage';
import studentConfigSlice from './studentConfigSlice';
import teacherConfigSlice from './teacherConfigSlice';
import themeConfigSlice from './themeConfigSlice';
import authConfigSlice from './authConfigSlice';

const rootReducer = combineReducers({
  auth: authConfigSlice,
  student: persistReducer(
    {
      key: 'student',
      storage,
      whitelist: ['currnetNotice', 'currentQuestion', 'questions', 'answers', 'info', 'stepQuestion', 'allAnswered'],
    },
    studentConfigSlice,
  ),
  teacher: persistReducer(
    {
      key: 'teacher',
      storage,
      whitelist: ['fiscalYears', 'defaultAvt'],
    },
    teacherConfigSlice,
  ),
  theme: persistReducer(
    {
      key: 'theme',
      storage,
      whitelist: ['locale'],
    },
    themeConfigSlice,
  ),
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export default store;
export const persistor = persistStore(store);

export type IRootState = ReturnType<typeof rootReducer>;
