import axios from 'axios';
import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';

import {STORAGE_KEYS} from '../../constants/storage';
import {LatLngPoint} from '../../types/liveTracking';
import {
  getStorageValue,
  removeStorageValue,
  setStorageValue,
} from '../../utility/asyncstorage';
import {decodePolyline} from '../../utility/mapPolyline';
import {getGoogleMapsApiKey} from '../../utility/googleMapsConfig';

const GOOGLE_DIRECTIONS_API_URL =
  'https://maps.googleapis.com/maps/api/directions/json';
const DEFAULT_INITIAL_ROUTE = 'onboarding';

type UserDetails = {
  id?: string | number;
  name?: string;
  email?: string;
  mobile?: string;
  [key: string]: any;
};

interface CommonState {
  accessToken: string;
  authIsLoading: boolean;
  initialRouteName: string;
  isAppLockEnabled: boolean;
  isAuthenticated: boolean;
  isHydrated: boolean;
  userDetails: UserDetails | null;
}

const initialState: CommonState = {
  accessToken: '',
  authIsLoading: false,
  initialRouteName: DEFAULT_INITIAL_ROUTE,
  isAppLockEnabled: false,
  isAuthenticated: false,
  isHydrated: false,
  userDetails: null,
};

const persistInitialRoute = async (routeName: string) => {
  await setStorageValue(STORAGE_KEYS.INITIAL_ROUTE, routeName);
};

export const bootstrapAuth = createAsyncThunk('common/bootstrapAuth', async () => {
  const accessToken = (await getStorageValue(STORAGE_KEYS.ACCESS_TOKEN)) || '';
  const userDetailsRaw = await getStorageValue(STORAGE_KEYS.USER_DETAILS);
  const initialRouteName =
    (await getStorageValue(STORAGE_KEYS.INITIAL_ROUTE)) ||
    DEFAULT_INITIAL_ROUTE;

  return {
    accessToken,
    initialRouteName,
    userDetails: userDetailsRaw ? JSON.parse(userDetailsRaw) : null,
  };
});

export const logoutRequest = createAsyncThunk('common/logout', async () => {
  await removeStorageValue(STORAGE_KEYS.ACCESS_TOKEN);
  await removeStorageValue(STORAGE_KEYS.USER_DETAILS);
  await removeStorageValue(STORAGE_KEYS.INITIAL_ROUTE);

  return true;
});

export const getRouteCoordinates: any = createAsyncThunk(
  'common/getRouteCoordinates',
  async (
    payload: {
      data: {
        destination: LatLngPoint;
        origin: LatLngPoint;
      };
      callBack?: (response: LatLngPoint[]) => void;
      errCallBack?: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const googleMapsApiKey = await getGoogleMapsApiKey();

      const directionsResponse = await axios.get(GOOGLE_DIRECTIONS_API_URL, {
        params: {
          destination: `${payload.data.destination.latitude},${payload.data.destination.longitude}`,
          key: googleMapsApiKey,
          mode: 'driving',
          origin: `${payload.data.origin.latitude},${payload.data.origin.longitude}`,
        },
        timeout: 30000,
      });

      const route = directionsResponse?.data?.routes?.[0];
      const routeSteps = route?.legs?.[0]?.steps ?? [];

      if (!routeSteps.length) {
        throw new Error('No road route returned from Google Directions API.');
      }

      const routeCoordinates = routeSteps.flatMap(
        (step: {polyline?: {points?: string}}) =>
          step?.polyline?.points ? decodePolyline(step.polyline.points) : [],
      );

      if (!routeCoordinates.length) {
        throw new Error(
          'Google returned a route, but no step coordinates were available.',
        );
      }

      payload.callBack?.(routeCoordinates);
      return routeCoordinates;
    } catch (error: any) {
      const message = error?.message ?? 'Unknown error';
      payload.errCallBack?.(message);
      return thunkAPI.rejectWithValue(message);
    }
  },
);

const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    resetAuthStates: state => {
      state.accessToken = '';
      state.authIsLoading = false;
      state.initialRouteName = DEFAULT_INITIAL_ROUTE;
      state.isAuthenticated = false;
      state.userDetails = null;
      void removeStorageValue(STORAGE_KEYS.ACCESS_TOKEN);
      void removeStorageValue(STORAGE_KEYS.USER_DETAILS);
      void removeStorageValue(STORAGE_KEYS.INITIAL_ROUTE);
    },
    updateAppLockStatus: (state, action: PayloadAction<boolean>) => {
      state.isAppLockEnabled = action.payload;
    },
    updateInitialRouteName: (state, action: PayloadAction<string>) => {
      state.initialRouteName = action.payload;
      void persistInitialRoute(action.payload);
    },
  },
  extraReducers: builder => {
    builder.addCase(bootstrapAuth.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(bootstrapAuth.fulfilled, (state, action) => {
      state.accessToken = action.payload.accessToken;
      state.authIsLoading = false;
      state.initialRouteName = action.payload.initialRouteName;
      state.isAuthenticated = !!action.payload.accessToken;
      state.isHydrated = true;
      state.userDetails = action.payload.userDetails;
    });
    builder.addCase(bootstrapAuth.rejected, state => {
      state.authIsLoading = false;
      state.isHydrated = true;
    });

    builder.addCase(logoutRequest.pending, state => {
      state.authIsLoading = true;
    });
    builder.addCase(logoutRequest.fulfilled, state => {
      state.accessToken = '';
      state.authIsLoading = false;
      state.initialRouteName = DEFAULT_INITIAL_ROUTE;
      state.isAuthenticated = false;
      state.userDetails = null;
    });
    builder.addCase(logoutRequest.rejected, state => {
      state.authIsLoading = false;
    });
  },
});

export const {resetAuthStates, updateAppLockStatus, updateInitialRouteName} =
  commonSlice.actions;

export default commonSlice.reducer;
