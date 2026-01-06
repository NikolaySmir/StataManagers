import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk, ThunkDispatch } from "redux-thunk";
import { Action } from "redux";
import { contactsReducer } from "./reducers/contactsReducer";
import { favoriteContactsReducer } from "./reducers/favoriteContactsReducer";
import { groupContactsReducer } from "./reducers/groupContactsReducer";

const rootReducer = combineReducers({
  contacts: contactsReducer,
  favoriteContacts: favoriteContactsReducer,
  groupContacts: groupContactsReducer,
});

export const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(thunk)
);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = ThunkDispatch<RootState, unknown, Action<string>>;
export default store;
