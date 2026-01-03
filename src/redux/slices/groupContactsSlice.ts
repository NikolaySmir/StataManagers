import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

interface GroupContactsState {
  groupContacts: GroupContactsDto[];
}

const initialState: GroupContactsState = {
  groupContacts: [],
};

const groupContactsSlice = createSlice({
  name: "groupContacts",
  initialState,
  reducers: {
    setGroupContacts(state, action: PayloadAction<GroupContactsDto[]>) {
      state.groupContacts = action.payload;
    },
  },
});

export const { setGroupContacts } = groupContactsSlice.actions;
export default groupContactsSlice.reducer;
export { groupContactsSlice };
