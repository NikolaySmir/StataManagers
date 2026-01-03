import { AppDispatch } from "./store";
import { contactsSlice } from "./slices/contactsSlice";
import { groupContactsSlice } from "./slices/groupContactsSlice";
import { DATA_CONTACT } from "src/__data__";
import { setFavoriteContacts } from "./slices/favoriteContactsSplice";

export const loadContacts = () => async (dispatch: AppDispatch) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const data = require("src/__data__/contacts.json");
  dispatch(contactsSlice.actions.setContacts(data));
};

export const loadGroupContacts = () => async (dispatch: AppDispatch) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const data = require("src/__data__/group-contacts.json");
  dispatch(groupContactsSlice.actions.setGroupContacts(data));
};

export const loadFavoriteContacts =
  (): ((dispatch: AppDispatch) => Promise<void>) =>
  async (dispatch: AppDispatch): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const favoriteIds = [
          DATA_CONTACT[0].id,
          DATA_CONTACT[1].id,
          DATA_CONTACT[2].id,
          DATA_CONTACT[3].id,
        ];
        dispatch(setFavoriteContacts(favoriteIds));
        resolve();
      }, 1000);
    });
  };
