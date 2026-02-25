import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import searchSlice from './searchSlice';
import bookingSlice from './bookingSlice';
import paymentSlice from './paymentSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    search: searchSlice,
    booking: bookingSlice,
    payment: paymentSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
