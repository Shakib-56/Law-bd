import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {
  RouterProvider,
} from "react-router";
import { router } from './Routes/Routes.jsx';
import MyBookingContextProvider from './Context/MyBookingContextProvider.jsx';

createRoot(document.getElementById('root')).render(
  <MyBookingContextProvider>
  <RouterProvider router={router}></RouterProvider>

  </MyBookingContextProvider>
)
