//redux
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import APIKit from '../../apiServices';
import { API_END_POINTS } from '../../apiServices/apiEndpoint';
import { generateQuery } from '../../utility/common';

//Api calls
export const getAllDropdownOptions: any = createAsyncThunk(
  'getAllDropdownOptions',
  async (
    data: {
      query: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      let query = '';
      if (Object.keys(data?.query)?.length !== 0) {
        query = generateQuery(data?.query);
      }
      const response: any = await APIKit().get(
        `${API_END_POINTS.getAllDropdownOptions}?${query}`,
      );
      if (response?.status === 200 || response?.status === 201) {
        return response.data;
      }
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// Define the initial state
interface CommonState {
  isLoading: boolean;
  role: string;
  isAppLockEnabled: boolean;
  dropDownOptions: any;
  collectionCenters: any;
}

const initialState: CommonState = {
  isLoading: false,
  role: '',
  isAppLockEnabled: false,
  dropDownOptions: null,
  collectionCenters: [],
};

// Slice
const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    updateRole: (state, action: PayloadAction<string>) => {
      state.role = action.payload;
    },
    updateAppLockStatus: (state, action: PayloadAction<boolean>) => {
      state.isAppLockEnabled = action.payload;
    },
    updateCollectionCenters: (state, action: PayloadAction<any>) => {
      state.collectionCenters = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getAllDropdownOptions.pending, state => {
        state.isLoading = true;
      })
      .addCase(getAllDropdownOptions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dropDownOptions = action.payload;
      })
      .addCase(getAllDropdownOptions.rejected, state => {
        state.isLoading = false;
      });
  },
});

// Export actions and reducer
export const { updateRole, updateAppLockStatus, updateCollectionCenters } =
  commonSlice.actions;

export default commonSlice.reducer;
