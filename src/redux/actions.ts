import { ContactDto } from "src/types/dto/ContactDto";
import {
  SET_CONTACTS,
  SET_FAVORITE_CONTACTS,
  SET_GROUP_CONTACTS,
} from "../types/actionTypes";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const setContacts = (contacts: ContactDto[]) => ({
  type: SET_CONTACTS,
  payload: contacts,
});

export const setFavoriteContacts = (favoriteIds: ContactDto["id"][]) => ({
  type: SET_FAVORITE_CONTACTS,
  payload: favoriteIds,
});

export const setGroupContacts = (groups: GroupContactsDto[]) => ({
  type: SET_GROUP_CONTACTS,
  payload: groups,
});
