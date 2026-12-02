import { createSlice } from '@reduxjs/toolkit';
import { OFFERS } from '@/features/landing/data/offersContent';
import type { OfferItem } from '@/features/landing/types';

interface OffersState {
  items: OfferItem[];
}

const initialState: OffersState = {
  items: OFFERS,
};

const offersSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {},
});

export default offersSlice.reducer;
