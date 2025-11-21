import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Auth {
  user: string;
  name: string;
}

const initialState: Auth = {
  name: '',
  user: 'admin',
};

export const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    saveNameState: (state, action: PayloadAction<string>) => {
      state.name = action.payload;
    },
    saveUserRole: (state, action: PayloadAction<string>) => {
      state.user = action.payload;
    },

  },
});

export const { saveNameState, saveUserRole } = AuthSlice.actions;
export default AuthSlice.reducer;