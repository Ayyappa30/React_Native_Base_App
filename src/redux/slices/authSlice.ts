//redux
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import APIKit from '../../apiServices';
import { API_END_POINTS } from '../../apiServices/apiEndpoint';

//Api calls
// login request
export const loginRequest: any = createAsyncThunk
(
  'loginRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.loginRequest}`,
        data.data,
      );
      if (response?.status === 200 || response?.status === 201) {

        console.log('responsse,login',response?.data);
        
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// forgot password request
export const forgotPasswordRequest: any = createAsyncThunk(
  'forgotPasswordRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.forgotPasswordRequest}`,
        data.data,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// verify otp request
export const verifyOtpRequest: any = createAsyncThunk(
  'verifyOtpRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.verifyOtpRequest}`,
        data.data,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// resend otp request
export const resendOtpRequest: any = createAsyncThunk(
  'resendOtpRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.resendOtpRequest}`,
        data.data,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// createOrResetPasswordRequest
export const createOrResetPasswordRequest: any = createAsyncThunk(
  'createOrResetPasswordRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().put(
        `${API_END_POINTS.createOrResetPasswordRequest}`,
        data.data,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      } else {
        data.errCallBack(response?.message);
        return thunkAPI.rejectWithValue(response?.data ?? 'Unknown error');
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// changePasswordRequest
export const changePasswordRequest: any = createAsyncThunk(
  'changePasswordRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().put(
        `${API_END_POINTS.changePasswordRequest}`,
        data.data,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      } else {
        data.errCallBack(response?.message);
        return thunkAPI.rejectWithValue(response?.data ?? 'Unknown error');
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// farmerSignupRequest
export const farmerSignupRequest: any = createAsyncThunk(
  'farmerSignupRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.farmerSignupRequest}`,
        data.data,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      } else {
        data.errCallBack(response?.message);
        return thunkAPI.rejectWithValue(response?.data ?? 'Unknown error');
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// Define the initial state
interface AuthState {
  authIsLoading: boolean;
  initialRouteName: string;
  userDetails: any;
  accessToken: string;
  deeplink: string;
}

const initialState: AuthState = {
  authIsLoading: false,
  initialRouteName: 'role_selection',
  userDetails: '',
  accessToken: '',
  deeplink: "",
};

// Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateInitialRouteName: (state, action: PayloadAction<string>) => {
      state.initialRouteName = action.payload;
    },
    updateLoading: (state, action: PayloadAction<boolean>) => {
      state.authIsLoading = action.payload;
    },
    resetAuthStates: (state, action: PayloadAction<boolean>) => {
      state.authIsLoading = false;
      state.initialRouteName = 'role_selection';
      state.userDetails = '';
      state.accessToken = '';
    },
    resetTokenAndUserState: (state, action: PayloadAction<any>) => {
      state.authIsLoading = false;
      state.userDetails = action?.payload?.token.user;
      state.accessToken = action?.payload?.token?.access_token;
    },
    updateDeepLink: (state, action: PayloadAction<any>) => {
      state.deeplink = action.payload;
    },
    resetDeepLink: (state, action: PayloadAction<any>) => {
      state.deeplink = '';
    },
  },
  extraReducers: builder => {
    // loginRequest
    builder.addCase(loginRequest.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(loginRequest.fulfilled, (state, action) => {
      state.accessToken = action?.payload?.access_token;
      state.userDetails = action?.payload?.user;
      state.authIsLoading = false;
    });
    builder.addCase(loginRequest.rejected, state => {
      state.authIsLoading = false;
    });

    // // getParticipantsHomePageDetails_Farmer
    // builder.addCase(getParticipantsHomePageDetails_Farmer.pending, state => {
    //   state.authIsLoading = true;

    // });
    // builder.addCase(
    //   getParticipantsHomePageDetails_Farmer.fulfilled,
    //   (state, action) => {
    //     console.log(action?.payload);
    //     state.farmerHomePageDetails = action?.payload;
    //   },
    // );
    // builder.addCase(getParticipantsHomePageDetails_Farmer.rejected, state => {
    //   state.authIsLoading = false;
    // });

    // getParticipantsDetails_Farmer

    // forgotPasswordRequest
    builder.addCase(forgotPasswordRequest.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(forgotPasswordRequest.fulfilled, (state, action) => {
      state.authIsLoading = false;
    });
    builder.addCase(forgotPasswordRequest.rejected, state => {
      state.authIsLoading = false;
    });

    // verifyOtpRequest
    builder.addCase(verifyOtpRequest.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(verifyOtpRequest.fulfilled, (state, action) => {
      state.accessToken = action?.payload?.access_token;
      state.userDetails = action?.payload?.user;
      state.authIsLoading = false;
    });
    builder.addCase(verifyOtpRequest.rejected, state => {
      state.authIsLoading = false;
    });

    // resendOtpRequest
    builder.addCase(resendOtpRequest.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(resendOtpRequest.fulfilled, (state, action) => {
      state.authIsLoading = false;
    });
    builder.addCase(resendOtpRequest.rejected, state => {
      state.authIsLoading = false;
    });

    // createOrResetPasswordRequest
    builder.addCase(createOrResetPasswordRequest.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(createOrResetPasswordRequest.fulfilled, state => {
      state.authIsLoading = false;
    });
    builder.addCase(createOrResetPasswordRequest.rejected, state => {
      state.authIsLoading = false;
    });

    // changePasswordRequest
    builder.addCase(changePasswordRequest.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(changePasswordRequest.fulfilled, state => {
      state.authIsLoading = false;
    });
    builder.addCase(changePasswordRequest.rejected, state => {
      state.authIsLoading = false;
    });

    // farmerSignupRequest
    builder.addCase(farmerSignupRequest.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(farmerSignupRequest.fulfilled, state => {
      state.authIsLoading = false;
    });
    builder.addCase(farmerSignupRequest.rejected, state => {
      state.authIsLoading = false;
    });
  },
});

// Export actions and reducer
export const {
  updateInitialRouteName,
  updateLoading,
  resetAuthStates,
  resetTokenAndUserState,
  updateDeepLink
} = authSlice.actions;

export default authSlice.reducer;
