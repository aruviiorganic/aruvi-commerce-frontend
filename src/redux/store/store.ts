import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../slices/cartSlice";
import loadingReducer from "../slices/loadingSlice";

import { combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";

const storage = {
  getItem: (key: string): Promise<string | null> =>
    Promise.resolve(window.localStorage.getItem(key)),

  setItem: (key: string, value: string): Promise<string> => {
    window.localStorage.setItem(key, value);
    return Promise.resolve(value);
  },

  removeItem: (key: string): Promise<void> => {
    window.localStorage.removeItem(key);
    return Promise.resolve();
  },
};

const rootReducer = combineReducers({
  cart: cartReducer,
  loading: loadingReducer,
});

const persistConfig = {
  key: "aruvi-root",
  storage,
  whitelist: ["cart"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/REGISTER",
          "persist/FLUSH",
          "persist/PAUSE",
          "persist/PURGE",
          "persist/COMPLETE",
        ],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;