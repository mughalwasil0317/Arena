import { configureStore } from '@reduxjs/toolkit';
import { env } from '@/config/env';
import authReducer from '@/store/slices/authSlice';
import userReducer from '@/store/slices/userSlice';
import offersReducer from '@/store/slices/offersSlice';
import pricingReducer from '@/store/slices/pricingSlice';
import communityReducer from '@/store/slices/communitySlice';
import bookingReducer from '@/store/slices/bookingSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    offers: offersReducer,
    pricing: pricingReducer,
    community: communityReducer,
    booking: bookingReducer,
  },
  devTools: env.enableDevtools,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: true,
      immutableCheck: true,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
