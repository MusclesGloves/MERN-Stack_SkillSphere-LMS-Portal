import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux';
import { store } from './app/store.js';
import { Toaster } from 'sonner';
import { useLoadUserQuery } from './features/api/authApi';
import LoadingSpinner from './components/LoadingSpinner';
import React from 'react';

const Custom = ({ children }) => {
  const { isLoading } = useLoadUserQuery();
  return <>{isLoading ? <LoadingSpinner /> : <>{children}</>}</>;
};


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <Custom>
        <App />
        <Toaster />
      </Custom>
    </Provider>
  </StrictMode>,
)

// This code initializes a React application with Redux for state management.
// It uses React's StrictMode for highlighting potential problems in the application.
// The `Provider` component from `react-redux` makes the Redux store available to the rest of the app.
// The `createRoot` function from `react-dom/client` is used to render the main `App` component into the DOM element with the ID 'root'.
// The `store` is imported from the `store.js` file, which is configured with Redux Toolkit.
// The `index.css` file is imported for global styles.
