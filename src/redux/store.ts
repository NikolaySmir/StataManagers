import { configureStore } from "@reduxjs/toolkit";
import contactsReducer from "./slices/contactsSlice";
import groupContactsReducer from "./slices/groupContactsSlice";
import favoriteContactsReducer from "./slices/favoriteContactsSplice";

export const store = configureStore({
  reducer: {
    contactsState: contactsReducer,
    favoriteContactsState: favoriteContactsReducer,
    groupContactsState: groupContactsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
