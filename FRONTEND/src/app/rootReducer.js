import {combineReducers} from 'redux';
import authReducer from '../features/authSlice';
import { authApi } from '@/features/api/authApi';
import { courseApi } from '@/features/api/courseApi';
import { purchaseApi } from '@/features/api/purchaseApi';
import { courseProgressApi } from '@/features/api/courseProgressApi';

const rootReducer = combineReducers({
  [authApi.reducerPath]: authApi.reducer, // Import your auth API slice reducer
  [courseApi.reducerPath]: courseApi.reducer, // Import your course API slice reducer
  [purchaseApi.reducerPath]: purchaseApi.reducer,
  [courseProgressApi.reducerPath]: courseProgressApi.reducer,

  auth:authReducer, // Import your auth slice reducer
});

export default rootReducer;