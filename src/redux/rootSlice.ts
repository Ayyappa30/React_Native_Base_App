// core
import { combineReducers } from '@reduxjs/toolkit';

// slice
import authSlice from './slices/authSlice';
import commonSlice from './slices/commonSlice';

const rootReducer = combineReducers({
  auth: authSlice,
  common: commonSlice,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
