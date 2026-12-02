import { createSlice } from '@reduxjs/toolkit';
import { COMMUNITY_CARDS } from '@/features/landing/data/landingContent';
import type { CommunityCard } from '@/features/landing/types';

interface CommunityState {
  items: CommunityCard[];
}

const initialState: CommunityState = {
  items: COMMUNITY_CARDS,
};

const communitySlice = createSlice({
  name: 'community',
  initialState,
  reducers: {},
});

export default communitySlice.reducer;
