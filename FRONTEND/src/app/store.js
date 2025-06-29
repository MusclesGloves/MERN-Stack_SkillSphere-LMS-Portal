// The store is configured with an empty reducer object.
// You can add reducers for different slices of your application state here.

import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer'; // Import the rootReducer that combines all your reducers
import { authApi } from '@/features/api/authApi';
import { courseApi } from '@/features/api/courseApi';
import { purchaseApi } from '@/features/api/purchaseApi';
import { courseProgressApi } from '@/features/api/courseProgressApi';
// This file configures the Redux store for your application.

export const store = configureStore({
  reducer: rootReducer, // Use the rootReducer that combines all your reducers
  middleware: (defaultMiddleware) =>
    defaultMiddleware().concat(authApi.middleware, courseApi.middleware, purchaseApi.middleware, courseProgressApi.middleware), // Add any additional middleware here if needed
});

const initializeApp = async () => {
  await store.dispatch(authApi.endpoints.loadUser.initiate({}, { forceRefetch: true }));
}

initializeApp();
