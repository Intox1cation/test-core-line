import { createSlice } from '@reduxjs/toolkit';

interface SliceState {
  isOpen: boolean
}

const initialState: SliceState = {
  isOpen: false,
}

export const headerSlice = createSlice({
  name: 'header',
  initialState,
  reducers: {
    openDrawer: (state) => {
      state.isOpen = true;
    },
    closeDrawer: (state) => {
      state.isOpen = false;
    },
  },
})

export const { openDrawer, closeDrawer } = headerSlice.actions;

export default headerSlice.reducer;