import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import issReducer from "./issSlice";

const persistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(persistConfig, issReducer);

export const store = configureStore({
  reducer: {
    iss: persistedReducer,
  },
});

export const persistor = persistStore(store);
