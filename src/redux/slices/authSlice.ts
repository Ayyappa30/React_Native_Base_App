import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';

import {authApi} from '../../apiServices/authApi';
import {STORAGE_KEYS} from '../../constants/storage';
import {
  getStorageValue,
  removeStorageValue,
  setStorageValue,
} from '../../utility/asyncstorage';

type AsyncThunkPayload = {
  data: any;
  callBack: (response: any) => void;
  errCallBack: (response: any) => void;
};

type UserDetails = {
  id?: string | number;
  name?: string;
  email?: string;
  mobile?: string;
  role?: string;
  pillar?: string;
  [key: string]: any;
};

interface AuthState {
  authIsLoading: boolean;
  isHydrated: boolean;
  isAuthenticated: boolean;
  initialRouteName: string;
  userDetails: UserDetails | null;
  accessToken: string;
  deeplink: string;
  errorMessage: string;
}

const initialState: AuthState = {
  authIsLoading: false,
  isHydrated: false,
  isAuthenticated: false,
  initialRouteName: 'role_selection',
  userDetails: null,
  accessToken: '',
  deeplink: '',
  errorMessage: '',
};

const persistSession = async (payload: {
  accessToken?: string;
  user?: UserDetails | null;
  initialRouteName?: string;
}) => {
  if (payload.accessToken !== undefined) {
    await setStorageValue(STORAGE_KEYS.ACCESS_TOKEN, payload.accessToken || '');
  }

  if (payload.user !== undefined) {
    await setStorageValue(
      STORAGE_KEYS.USER_DETAILS,
      JSON.stringify(payload.user || null),
    );
  }

  if (payload.initialRouteName) {
    await setStorageValue(STORAGE_KEYS.INITIAL_ROUTE, payload.initialRouteName);
  }
};

export const bootstrapAuth = createAsyncThunk('auth/bootstrap', async () => {
  const accessToken = (await getStorageValue(STORAGE_KEYS.ACCESS_TOKEN)) || '';
  const userDetailsRaw = await getStorageValue(STORAGE_KEYS.USER_DETAILS);
  const initialRouteName =
    (await getStorageValue(STORAGE_KEYS.INITIAL_ROUTE)) || 'role_selection';

  return {
    accessToken,
    userDetails: userDetailsRaw ? JSON.parse(userDetailsRaw) : null,
    initialRouteName,
  };
});

export const logoutRequest = createAsyncThunk('auth/logout', async () => {
  await removeStorageValue(STORAGE_KEYS.ACCESS_TOKEN);
  await removeStorageValue(STORAGE_KEYS.USER_DETAILS);
  await removeStorageValue(STORAGE_KEYS.INITIAL_ROUTE);

  return true;
});

export const loginRequest: any = createAsyncThunk(
  'auth/login',
  async (payload: AsyncThunkPayload, thunkAPI) => {
    try {
      const response = await authApi.login(payload.data);
      await persistSession({
        accessToken: response?.access_token || '',
        user: response?.user || null,
        initialRouteName: 'farmerBottomTab_farmer',
      });
      payload.callBack(response);
      return response;
    } catch (error: any) {
      const message = error?.message ?? 'Unknown error';
      payload.errCallBack(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const forgotPasswordRequest: any = createAsyncThunk(
  'auth/forgotPassword',
  async (payload: AsyncThunkPayload, thunkAPI) => {
    try {
      const response = await authApi.forgotPassword(payload.data);
      payload.callBack(response);
      return response;
    } catch (error: any) {
      const message = error?.message ?? 'Unknown error';
      payload.errCallBack(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const verifyOtpRequest: any = createAsyncThunk(
  'auth/verifyOtp',
  async (payload: AsyncThunkPayload, thunkAPI) => {
    try {
      const response = await authApi.verifyOtp(payload.data);
      await persistSession({
        accessToken: response?.access_token || response?.token?.access_token || '',
        user: response?.user || response?.token?.user || null,
      });
      payload.callBack(response);
      return response;
    } catch (error: any) {
      const message = error?.message ?? 'Unknown error';
      payload.errCallBack(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const resendOtpRequest: any = createAsyncThunk(
  'auth/resendOtp',
  async (payload: AsyncThunkPayload, thunkAPI) => {
    try {
      const response = await authApi.resendOtp(payload.data);
      payload.callBack(response);
      return response;
    } catch (error: any) {
      const message = error?.message ?? 'Unknown error';
      payload.errCallBack(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const createOrResetPasswordRequest: any = createAsyncThunk(
  'auth/createOrResetPassword',
  async (payload: AsyncThunkPayload, thunkAPI) => {
    try {
      const response = await authApi.createOrResetPassword(payload.data);
      payload.callBack(response);
      return response;
    } catch (error: any) {
      const message = error?.message ?? 'Unknown error';
      payload.errCallBack(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const changePasswordRequest: any = createAsyncThunk(
  'auth/changePassword',
  async (payload: AsyncThunkPayload, thunkAPI) => {
    try {
      const response = await authApi.changePassword(payload.data);
      payload.callBack(response);
      return response;
    } catch (error: any) {
      const message = error?.message ?? 'Unknown error';
      payload.errCallBack(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

export const farmerSignupRequest: any = createAsyncThunk(
  'auth/farmerSignup',
  async (payload: AsyncThunkPayload, thunkAPI) => {
    try {
      const response = await authApi.signupFarmer(payload.data);
      if (response?.token?.access_token || response?.token?.user) {
        await persistSession({
          accessToken: response?.token?.access_token || '',
          user: response?.token?.user || null,
        });
      }
      payload.callBack(response);
      return response;
    } catch (error: any) {
      const message = error?.message ?? 'Unknown error';
      payload.errCallBack(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateInitialRouteName: (state, action: PayloadAction<string>) => {
      state.initialRouteName = action.payload;
      void setStorageValue(STORAGE_KEYS.INITIAL_ROUTE, action.payload);
    },
    updateLoading: (state, action: PayloadAction<boolean>) => {
      state.authIsLoading = action.payload;
    },
    resetAuthStates: (state, _action: PayloadAction<boolean>) => {
      state.authIsLoading = false;
      state.isAuthenticated = false;
      state.initialRouteName = 'role_selection';
      state.userDetails = null;
      state.accessToken = '';
      state.errorMessage = '';
      state.deeplink = '';
      void removeStorageValue(STORAGE_KEYS.ACCESS_TOKEN);
      void removeStorageValue(STORAGE_KEYS.USER_DETAILS);
      void removeStorageValue(STORAGE_KEYS.INITIAL_ROUTE);
    },
    resetTokenAndUserState: (state, action: PayloadAction<any>) => {
      state.authIsLoading = false;
      state.userDetails = action?.payload?.token?.user || null;
      state.accessToken = action?.payload?.token?.access_token || '';
      state.isAuthenticated = !!state.accessToken;
      void persistSession({
        accessToken: state.accessToken,
        user: state.userDetails,
      });
    },
    updateDeepLink: (state, action: PayloadAction<string>) => {
      state.deeplink = action.payload;
    },
    resetDeepLink: (state, _action: PayloadAction<any>) => {
      state.deeplink = '';
    },
    clearAuthError: state => {
      state.errorMessage = '';
    },
  },
  extraReducers: builder => {
    builder.addCase(bootstrapAuth.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(bootstrapAuth.fulfilled, (state, action) => {
      state.authIsLoading = false;
      state.isHydrated = true;
      state.accessToken = action.payload.accessToken;
      state.userDetails = action.payload.userDetails;
      state.initialRouteName = action.payload.initialRouteName;
      state.isAuthenticated = !!action.payload.accessToken;
    });
    builder.addCase(bootstrapAuth.rejected, state => {
      state.authIsLoading = false;
      state.isHydrated = true;
    });

    builder.addCase(logoutRequest.fulfilled, state => {
      state.authIsLoading = false;
      state.isAuthenticated = false;
      state.initialRouteName = 'role_selection';
      state.userDetails = null;
      state.accessToken = '';
      state.errorMessage = '';
      state.deeplink = '';
    });

    const setPending = (state: AuthState) => {
      state.authIsLoading = true;
      state.errorMessage = '';
    };

    const setRejected = (state: AuthState, action: any) => {
      state.authIsLoading = false;
      state.errorMessage = String(action?.payload || 'Request failed');
    };

    builder.addCase(loginRequest.pending, setPending);
    builder.addCase(loginRequest.fulfilled, (state, action) => {
      state.authIsLoading = false;
      state.isAuthenticated = true;
      state.accessToken = action?.payload?.access_token || '';
      state.userDetails = action?.payload?.user || null;
      state.initialRouteName = 'farmerBottomTab_farmer';
    });
    builder.addCase(loginRequest.rejected, setRejected);

    builder.addCase(forgotPasswordRequest.pending, setPending);
    builder.addCase(forgotPasswordRequest.fulfilled, state => {
      state.authIsLoading = false;
    });
    builder.addCase(forgotPasswordRequest.rejected, setRejected);

    builder.addCase(verifyOtpRequest.pending, setPending);
    builder.addCase(verifyOtpRequest.fulfilled, (state, action) => {
      state.authIsLoading = false;
      state.accessToken =
        action?.payload?.access_token || action?.payload?.token?.access_token || '';
      state.userDetails = action?.payload?.user || action?.payload?.token?.user || null;
      state.isAuthenticated = !!state.accessToken;
    });
    builder.addCase(verifyOtpRequest.rejected, setRejected);

    builder.addCase(resendOtpRequest.pending, setPending);
    builder.addCase(resendOtpRequest.fulfilled, state => {
      state.authIsLoading = false;
    });
    builder.addCase(resendOtpRequest.rejected, setRejected);

    builder.addCase(createOrResetPasswordRequest.pending, setPending);
    builder.addCase(createOrResetPasswordRequest.fulfilled, state => {
      state.authIsLoading = false;
    });
    builder.addCase(createOrResetPasswordRequest.rejected, setRejected);

    builder.addCase(changePasswordRequest.pending, setPending);
    builder.addCase(changePasswordRequest.fulfilled, state => {
      state.authIsLoading = false;
    });
    builder.addCase(changePasswordRequest.rejected, setRejected);

    builder.addCase(farmerSignupRequest.pending, setPending);
    builder.addCase(farmerSignupRequest.fulfilled, state => {
      state.authIsLoading = false;
    });
    builder.addCase(farmerSignupRequest.rejected, setRejected);
  },
});

export const {
  updateInitialRouteName,
  updateLoading,
  resetAuthStates,
  resetTokenAndUserState,
  updateDeepLink,
  resetDeepLink,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
