// store.js

import { configureStore, combineReducers, createSlice } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storageSession from "redux-persist/lib/storage/session";
import { encryptTransform } from "redux-persist-transform-encrypt";
import commonPropsSlice from "../features/commonProps";
import userProfileSlice from "../features/userProfile";
const rootReducer = combineReducers({
  commonProps: commonPropsSlice,
  userProfile: userProfileSlice,
});

const persistConfig = {
  key: "root",
  storage: storageSession,
  transforms: [
    encryptTransform({
      secretKey:
        "c1d8f34ac7d3b2f8e14a7b95d9e8e0f249cf1c85bfbfd1b9a9e8d2f72c4dabc1",
      onError: function (error) {
        console.error("Encryption Error:", error);
      },
    }),
  ],
  whitelist: ["commonProps", "userProfile"],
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
