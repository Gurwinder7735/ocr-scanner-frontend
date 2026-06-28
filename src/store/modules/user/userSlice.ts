import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/types/models/User";
import type { UserState } from "./userTypes";

const initialState: UserState = {
  profile: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<User | null>) => {
      state.profile = action.payload;
    },
  },
});

export const { setProfile } = userSlice.actions;
export default userSlice.reducer;
