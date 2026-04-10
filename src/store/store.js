import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import businessUnitReducer from "./businessUnitSlice";

const rootReducer = combineReducers({
  businessUnit: businessUnitReducer,
});

const persistConfig = {
  key: "root",
  storage, // web: localStorage
  whitelist: ["businessUnit"], // only persist BU id/name
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);
