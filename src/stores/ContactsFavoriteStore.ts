import { makeAutoObservable } from "mobx";
import { DATA_CONTACT } from "src/__data__";

class FavoriteContactsStore {
  favoriteIds: string[] = [];
  loading: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  feachFavoriteContacts() {
    this.loading = true;
    this.favoriteIds = [
      DATA_CONTACT[0].id,
      DATA_CONTACT[1].id,
      DATA_CONTACT[2].id,
      DATA_CONTACT[3].id,
    ];
    this.loading = false;
  }
}

export const favoriteContactsStore = new FavoriteContactsStore();
