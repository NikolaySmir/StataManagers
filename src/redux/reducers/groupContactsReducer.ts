import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

const initialState: GroupContactsDto[] = [];

export const groupContactsReducer = (
  state = initialState,
  action: { type: string; payload: GroupContactsDto[] }
): GroupContactsDto[] => {
  switch (action.type) {
    case "SET_GROUP_CONTACTS":
      return action.payload;
    default:
      return state;
  }
};
