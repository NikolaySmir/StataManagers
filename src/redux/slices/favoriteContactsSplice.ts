import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FavoriteContactsDto } from "src/types/dto/FavoriteContactsDto";

interface FavoriteContactsState {
  favoriteContacts: FavoriteContactsDto;
}

const initialState: FavoriteContactsState = {
  favoriteContacts: [],
};

const favoriteContactsSlice = createSlice({
  name: "favoriteContacts",
  initialState,
  reducers: {
    setFavoriteContacts(state, action: PayloadAction<FavoriteContactsDto>) {
      state.favoriteContacts = action.payload;
    },
  },
});

export const { setFavoriteContacts } = favoriteContactsSlice.actions;
export default favoriteContactsSlice.reducer;
