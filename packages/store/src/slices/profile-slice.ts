import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { User } from "@workspace/types/user";

export type ProfileState = {
  info: User | null;
  isLoading: boolean;
};

const initialState: ProfileState = {
  info: null,
  isLoading: true,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setProfileInfo: (state, action: PayloadAction<User | null>) => {
      state.info = action.payload;
      state.isLoading = false;
    },
    resetProfile: (state) => {
      state.info = null;
      state.isLoading = false;
    },
  },
});

export const { setProfileInfo, resetProfile } = profileSlice.actions;

export default profileSlice.reducer;
