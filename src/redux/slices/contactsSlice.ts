import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { ContactDto } from "src/types/dto/ContactDto";

interface ContactsState {
  contacts: ContactDto[];
}

const initialState: ContactsState = {
  contacts: [],
};

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    setContacts(state, action: PayloadAction<ContactDto[]>) {
      state.contacts = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      fetchContacts.fulfilled,
      (state, action: PayloadAction<ContactDto[]>) => {
        state.contacts = action.payload;
      }
    );
  },
});

export const fetchContacts = createAsyncThunk(
  "contacts/fetchContacts",
  async () => {
    const response = await fetch(
      "https://fs.gcfiles.net/fileservice/file/download/a/177331/sc/280/h/3f9021c6ea91fc0306ceb0e9c2f2e56c.json"
    );
    const data: ContactDto[] = await response.json();
    return data;
  }
);

export const { setContacts } = contactsSlice.actions;
export default contactsSlice.reducer;
export { contactsSlice };
