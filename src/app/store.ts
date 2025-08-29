import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storageSession from 'redux-persist/lib/storage/session';
import { combineReducers } from 'redux';
import userReducer from '@/features/user/userSlice';
import applicationsReducer from '@/features/applications/applicationSlice';
import employeeReducer from '@/features/employee/employeeSlice';
import allRoleReducer from '@/features/roleManagement/roleSlice';
import reporterReducer from '@/features/user/repoterSlice';
import kraReducer from '@/features/user/kraSlice';
import dashboardReducer from '@/features/dashboard/dashboardSlice';
import historyReducer from '@/features/user/userHistorySlice';

const persistConfig = {
  key: 'root',
  storage: storageSession,
  whitelist: ['employee', 'user', 'applications', 'allRole', 'kra'],
};

const rootReducer = combineReducers({
  employee: employeeReducer,
  user: userReducer,
  applications: applicationsReducer,
  roles: allRoleReducer,
  reporter: reporterReducer,
  kra: kraReducer,
  dashboard: dashboardReducer,
  history: historyReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persister = persistStore(store);

// Define types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
