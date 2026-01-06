import { Dispatch } from "redux";
import { setContacts, setFavoriteContacts, setGroupContacts } from "./actions";
import { DATA_CONTACT, DATA_GROUP_CONTACT } from "src/__data__";

export const loadContacts = () => (dispatch: Dispatch) => {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      dispatch(setContacts(DATA_CONTACT));
      resolve();
    }, 1000);
  });
};

export const loadGroupContacts = () => (dispatch: Dispatch) => {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      dispatch(setGroupContacts(DATA_GROUP_CONTACT));
      resolve();
    }, 1000);
  });
};

export const loadFavoriteContacts = () => (dispatch: Dispatch) => {
  return new Promise<void>((resolve) => {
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
