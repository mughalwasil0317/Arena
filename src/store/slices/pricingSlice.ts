import { createSlice } from '@reduxjs/toolkit';
import { MEMBERSHIP_PLANS, STANDARD_RATES } from '@/features/landing/data/landingContent';
import type { MembershipPlan, RateItem } from '@/features/landing/types';

interface PricingState {
  rates: RateItem[];
  plans: MembershipPlan[];
}

const initialState: PricingState = {
  rates: STANDARD_RATES,
  plans: MEMBERSHIP_PLANS,
};

const pricingSlice = createSlice({
  name: 'pricing',
  initialState,
  reducers: {},
});

export default pricingSlice.reducer;
