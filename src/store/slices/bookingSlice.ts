import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { BOOKING_STEPS } from '@/features/landing/data/landingContent';
import type { BookingStep } from '@/features/landing/types';
import type { ApiStatus } from '@/types/api';
import { clampString } from '@/utils/security';

interface BookingState {
  steps: BookingStep[];
  activeStepId: string;
  status: ApiStatus;
  message: string | null;
}

const initialState: BookingState = {
  steps: BOOKING_STEPS,
  activeStepId: BOOKING_STEPS[0]?.id ?? 'date',
  status: 'idle',
  message: null,
};

export const checkAvailability = createAsyncThunk(
  'booking/checkAvailability',
  async (stepId: string) => {
    const safeStep = clampString(stepId, 32);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 500);
    });
    return `Availability check queued for "${safeStep}". Connect API endpoint next.`;
  },
);

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setActiveStep(state, action: PayloadAction<string>) {
      const next = clampString(action.payload, 32);
      if (state.steps.some((step) => step.id === next)) {
        state.activeStepId = next;
        state.message = null;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAvailability.pending, (state) => {
        state.status = 'loading';
        state.message = null;
      })
      .addCase(checkAvailability.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.message = action.payload;
      })
      .addCase(checkAvailability.rejected, (state) => {
        state.status = 'failed';
        state.message = 'Could not check availability. Try again.';
      });
  },
});

export const { setActiveStep } = bookingSlice.actions;
export default bookingSlice.reducer;
