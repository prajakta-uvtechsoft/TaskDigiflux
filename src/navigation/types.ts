import type { Product } from '../store/slices/productSlice';

export type GuestStackParamList = {
  Welcome: undefined;
  Login: undefined;
};

export type AuthStackParamList = {
  MainTabs: undefined;
  ProductDetail: { product: Product };
};

export type MainTabParamList = {
  Home: undefined;
  Dashboard: undefined;
  ProfileStack: undefined;
};

export type ProfileDrawerParamList = {
  Profile: undefined;
};
