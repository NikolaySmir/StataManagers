import { ContactDto } from "src/types/dto/ContactDto";
import { SET_CONTACTS } from "../../types/actionTypes";

type State = ContactDto[];

const initialState: State = [];

export const contactsReducer = (
  state = initialState,
  action: { type: string; payload: ContactDto[] }
): State => {
  switch (action.type) {
    case SET_CONTACTS:
      return action.payload;
    default:
      return state;
  }
};
