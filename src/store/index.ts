import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import productReducer from './slices/productSlice';
import { getStoredAuth } from '../storage/authStorage';
import { login, loginAsGuest } from './slices/userSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    products: productReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export async function hydrateAuth(): Promise<void> {
  const stored = await getStoredAuth();
  if (stored.isGuest) {
    store.dispatch(loginAsGuest());
  } else if (stored.username) {
    store.dispatch(login(stored.username));
  }
}
