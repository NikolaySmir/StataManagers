import { AppDispatch } from "./store";
import { DATA_CONTACT } from "src/__data__";
import { setFavoriteContacts } from "./slices/favoriteContactsSplice";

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
