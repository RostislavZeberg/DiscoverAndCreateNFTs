// DiscoverAndCreateNFTs\src\store\slices\isBurgerOpen.ts
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'; 

interface BurgerOpenState {
  isBurgerOpen: boolean;
}

const initialState: BurgerOpenState = {
  isBurgerOpen: false,
};

export const isBurgerOpenSlice = createSlice({
  name: 'modal-open',
  initialState,
  reducers: {
    toggleIsBurgerOpen: (state) => {
      state.isBurgerOpen = !state.isBurgerOpen;
    },
    setIsBurgerOpen: (state, action: PayloadAction<boolean>) => {
      state.isBurgerOpen = action.payload;
    },
  },
});

export const { toggleIsBurgerOpen, setIsBurgerOpen } = isBurgerOpenSlice.actions;
export default isBurgerOpenSlice.reducer;