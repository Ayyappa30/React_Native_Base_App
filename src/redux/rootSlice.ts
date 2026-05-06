// core
import {combineReducers} from '@reduxjs/toolkit';

// slice
import commonSlice from './slices/commonSlice';

const rootReducer = combineReducers({
  common: commonSlice,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
