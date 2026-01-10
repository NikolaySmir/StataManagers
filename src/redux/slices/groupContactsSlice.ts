import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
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
  extraReducers: (builder) => {
    builder.addCase(
      fetchContactsGroups.fulfilled,
      (state, action: PayloadAction<GroupContactsDto[]>) => {
        state.groupContacts = action.payload;
      }
    );
  },
});

export const fetchContactsGroups = createAsyncThunk(
  "contactsGroups/fetchContactsGroups",
  async () => {
    const response = await fetch(
      "https://fs.gcfiles.net/fileservice/file/download/a/177331/sc/398/h/e6c614d4c59fd9b546fb5abdfb456dd5.json"
    );
    const data: GroupContactsDto[] = await response.json();
    return data;
  }
);

export const { setGroupContacts } = groupContactsSlice.actions;
export default groupContactsSlice.reducer;
export { groupContactsSlice };
