import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PaymentState {
  coupon: string;
  discount: number;
  paymentStatus: 'idle' | 'processing' | 'success' | 'failed';
}

const initialState: PaymentState = {
  coupon: '',
  discount: 0,
  paymentStatus: 'idle',
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setCoupon: (state, action: PayloadAction<string>) => {
      state.coupon = action.payload;
    },
    setDiscount: (state, action: PayloadAction<number>) => {
      state.discount = action.payload;
    },
    setPaymentStatus: (state, action: PayloadAction<PaymentState['paymentStatus']>) => {
      state.paymentStatus = action.payload;
    },
    resetPayment: (state) => {
      state.coupon = '';
      state.discount = 0;
      state.paymentStatus = 'idle';
    },
  },
});

export const { setCoupon, setDiscount, setPaymentStatus, resetPayment } = paymentSlice.actions;
export default paymentSlice.reducer;
