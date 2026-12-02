import type { PropsWithChildren, ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/store/slices/authSlice';
import userReducer from '@/store/slices/userSlice';
import offersReducer from '@/store/slices/offersSlice';
import pricingReducer from '@/store/slices/pricingSlice';
import communityReducer from '@/store/slices/communitySlice';
import bookingReducer from '@/store/slices/bookingSlice';

function createTestStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      users: userReducer,
      offers: offersReducer,
      pricing: pricingReducer,
      community: communityReducer,
      booking: bookingReducer,
    },
  });
}

interface ExtendedOptions extends Omit<RenderOptions, 'wrapper'> {
  route?: string;
}

export function renderWithProviders(
  ui: ReactElement,
  { route = '/', ...options }: ExtendedOptions = {},
) {
  const store = createTestStore();

  function Wrapper({ children }: PropsWithChildren) {
    return (
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
      </Provider>
    );
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...options }),
  };
}
