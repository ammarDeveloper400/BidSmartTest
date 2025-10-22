// import { configureStore } from "@reduxjs/toolkit";
// import { persistStore, persistReducer } from "redux-persist";
// import storage from "redux-persist/lib/storage";
// import fileUploadReducer from "./fileUploadSlice";

// // Persist config
// const persistConfig = {
//   key: "root",
//   storage,
//   whitelist: ["fileUpload", "files"],
// };

// const persistedReducer = persistReducer(persistConfig, fileUploadReducer);

// export const store = configureStore({
//   reducer: {
//     fileUpload: persistedReducer,
//   },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware({
//       serializableCheck: false,
//     }),
// });

// export const persistor = persistStore(store);












import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import chatReducer from "./chatSlice";

const chatPersistConfig = {
  key: "chat",
  storage,
  whitelist: ["chats", "activeChatId"], // persist only what you need
};

const rootReducer = combineReducers({
  chat: persistReducer(chatPersistConfig, chatReducer),
});

export const store = configureStore({
  reducer: rootReducer,
  // devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);
