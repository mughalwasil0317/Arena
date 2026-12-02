import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  fetchCurrentUser,
  loginRequest,
  logoutRequest,
} from '@/services/api/authApi';
import type { AuthUser, LoginPayload } from '@/features/auth/types';
import type { ApiError, ApiStatus } from '@/types/api';
import { tokenStorage } from '@/utils/security';
import { isValidEmail } from '@/utils/security';

interface AuthState {
  user: AuthUser | null;
  status: ApiStatus;
  error: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  status: 'idle',
  error: null,
  isAuthenticated: Boolean(tokenStorage.getAccessToken()),
};

export const login = createAsyncThunk<
  AuthUser,
  LoginPayload,
  { rejectValue: ApiError }
>('auth/login', async (payload, { rejectWithValue }) => {
  if (!isValidEmail(payload.email) || payload.password.length < 8) {
    return rejectWithValue({ message: 'Invalid credentials format.' });
  }

  try {
    const response = await loginRequest(payload);
    tokenStorage.setAccessToken(response.accessToken);
    return response.user;
  } catch (error) {
    const apiError = error as ApiError;
    return rejectWithValue({
      message: apiError.message || 'Login failed.',
      status: apiError.status,
    });
  }
});

export const loadCurrentUser = createAsyncThunk<
  AuthUser,
  void,
  { rejectValue: ApiError }
>('auth/me', async (_, { rejectWithValue }) => {
  try {
    return await fetchCurrentUser();
  } catch (error) {
    const apiError = error as ApiError;
    tokenStorage.clear();
    return rejectWithValue({
      message: apiError.message || 'Session expired.',
      status: apiError.status,
    });
  }
});

export const logout = createAsyncThunk<void, void, { rejectValue: ApiError }>(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await logoutRequest();
    } catch (error) {
      const apiError = error as ApiError;
      return rejectWithValue({
        message: apiError.message || 'Logout failed.',
        status: apiError.status,
      });
    } finally {
      tokenStorage.clear();
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
    setUser(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload;
      state.isAuthenticated = Boolean(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message ?? 'Login failed.';
        state.isAuthenticated = false;
        state.user = null;
      })
      .addCase(loadCurrentUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(loadCurrentUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loadCurrentUser.rejected, (state, action) => {
        state.status = 'failed';
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload?.message ?? null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.status = 'idle';
        state.error = null;
      })
      .addCase(logout.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.status = 'idle';
      });
  },
});

export const { clearAuthError, setUser } = authSlice.actions;
export default authSlice.reducer;
