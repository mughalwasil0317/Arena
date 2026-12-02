import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchUserById, fetchUsers } from '@/services/api/userApi';
import type { AuthUser } from '@/features/auth/types';
import type { ApiError, ApiStatus } from '@/types/api';
import { clampString } from '@/utils/security';

interface UserState {
  list: AuthUser[];
  selected: AuthUser | null;
  status: ApiStatus;
  error: string | null;
}

const initialState: UserState = {
  list: [],
  selected: null,
  status: 'idle',
  error: null,
};

export const getUsers = createAsyncThunk<
  AuthUser[],
  void,
  { rejectValue: ApiError }
>('users/list', async (_, { rejectWithValue }) => {
  try {
    const response = await fetchUsers();
    return response.data;
  } catch (error) {
    const apiError = error as ApiError;
    return rejectWithValue({
      message: apiError.message || 'Failed to load users.',
      status: apiError.status,
    });
  }
});

export const getUserById = createAsyncThunk<
  AuthUser,
  string,
  { rejectValue: ApiError }
>('users/byId', async (id, { rejectWithValue }) => {
  const safeId = clampString(id, 64);
  if (!safeId) {
    return rejectWithValue({ message: 'Invalid user id.' });
  }

  try {
    return await fetchUserById(safeId);
  } catch (error) {
    const apiError = error as ApiError;
    return rejectWithValue({
      message: apiError.message || 'Failed to load user.',
      status: apiError.status,
    });
  }
});

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearUserError(state) {
      state.error = null;
    },
    clearSelectedUser(state) {
      state.selected = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message ?? 'Failed to load users.';
      })
      .addCase(getUserById.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.selected = action.payload;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message ?? 'Failed to load user.';
      });
  },
});

export const { clearUserError, clearSelectedUser } = userSlice.actions;
export default userSlice.reducer;
