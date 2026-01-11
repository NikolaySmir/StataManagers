import { makeAutoObservable, flow } from "mobx";
import { ContactDto } from "src/types/dto/ContactDto";

class ContactsStore {
  contacts: ContactDto[] = [];
  loading: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setContacts(contacts: ContactDto[]) {
    this.contacts = contacts;
  }

  fetchContacts = flow(function* (this: ContactsStore) {
    this.loading = true;
    try {
      const response: Response = yield fetch(
        "https://fs.gcfiles.net/fileservice/file/download/a/177331/sc/280/h/3f9021c6ea91fc0306ceb0e9c2f2e56c.json"
      );
      const data: ContactDto[] = yield response.json();
      this.setContacts(data);
    } catch (error) {
      console.error("Ошибка загрузки контактов", error);
    } finally {
      this.loading = false;
    }
  });
}

export const contactsStore = new ContactsStore();
