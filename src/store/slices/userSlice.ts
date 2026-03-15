import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type UserState = {
  username: string;
  isAuthenticated: boolean;
  isGuest: boolean;
};

const initialState: UserState = {
  username: '',
  isAuthenticated: false,
  isGuest: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
      state.isAuthenticated = true;
      state.isGuest = false;
    },
    loginAsGuest: (state) => {
      state.username = 'Guest';
      state.isAuthenticated = true;
      state.isGuest = true;
    },
    logout: (state) => {
      state.username = '';
      state.isAuthenticated = false;
      state.isGuest = false;
    },
  },
});

export const { login, loginAsGuest, logout } = userSlice.actions;
export default userSlice.reducer;
