// DiscoverAndCreateNFTs\src\store\store.ts
import { configureStore } from '@reduxjs/toolkit';
import isBurgerOpenReducer from './slices/isBurgerOpen';

export const store = configureStore({
  reducer: {
    isBurgerOpen: isBurgerOpenReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;