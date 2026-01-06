const initialState: string[] = [];

export const favoriteContactsReducer = (
  state = initialState,
  action: { type: string; payload: string[] }
): string[] => {
  switch (action.type) {
    case "SET_FAVORITE_CONTACTS":
      return action.payload;
    default:
      return state;
  }
};
