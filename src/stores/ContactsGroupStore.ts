import { GroupContactsDto } from "./../types/dto/GroupContactsDto";
import { makeAutoObservable, flow } from "mobx";

class ContactsGroupStore {
  contactsGroup: GroupContactsDto[] = [];
  loading: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setContactsGroup(contactsGroup: GroupContactsDto[]) {
    this.contactsGroup = contactsGroup;
  }

  fetchContactsGroup = flow(function* (this: ContactsGroupStore) {
    this.loading = true;
    try {
      const response: Response = yield fetch(
        "https://fs.gcfiles.net/fileservice/file/download/a/177331/sc/398/h/e6c614d4c59fd9b546fb5abdfb456dd5.json"
      );
      const data: GroupContactsDto[] = yield response.json();
      this.setContactsGroup(data);
    } catch (error) {
      console.error("Ошибка загрузки групп", error);
    } finally {
      this.loading = false;
    }
  });
}

export const contactsGroupStore = new ContactsGroupStore();
