import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Seat, Passenger, Bus, Booking } from '@/types';

interface BookingState {
  selectedBus: Bus | null;
  selectedSeats: Seat[];
  passengers: Passenger[];
  boardingPoint: string;
  droppingPoint: string;
  seatLockTimer: number;
  bookingStatus: 'idle' | 'pending' | 'confirmed' | 'failed';
  currentBooking: Booking | null;
  bookings: Booking[];
}

const initialState: BookingState = {
  selectedBus: null,
  selectedSeats: [],
  passengers: [],
  boardingPoint: '',
  droppingPoint: '',
  seatLockTimer: 300,
  bookingStatus: 'idle',
  currentBooking: null,
  bookings: [],
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setSelectedBus: (state, action: PayloadAction<Bus>) => {
      state.selectedBus = action.payload;
      state.selectedSeats = [];
      state.passengers = [];
    },
    toggleSeat: (state, action: PayloadAction<Seat>) => {
      const idx = state.selectedSeats.findIndex(s => s.id === action.payload.id);
      if (idx >= 0) {
        state.selectedSeats.splice(idx, 1);
      } else if (state.selectedSeats.length < 6) {
        state.selectedSeats.push(action.payload);
      }
    },
    setPassengers: (state, action: PayloadAction<Passenger[]>) => {
      state.passengers = action.payload;
    },
    setBoardingPoint: (state, action: PayloadAction<string>) => {
      state.boardingPoint = action.payload;
    },
    setDroppingPoint: (state, action: PayloadAction<string>) => {
      state.droppingPoint = action.payload;
    },
    decrementTimer: (state) => {
      if (state.seatLockTimer > 0) state.seatLockTimer -= 1;
    },
    resetTimer: (state) => {
      state.seatLockTimer = 300;
    },
    setBookingStatus: (state, action: PayloadAction<BookingState['bookingStatus']>) => {
      state.bookingStatus = action.payload;
    },
    setCurrentBooking: (state, action: PayloadAction<Booking>) => {
      state.currentBooking = action.payload;
      state.bookings.push(action.payload);
    },
    cancelBooking: (state, action: PayloadAction<string>) => {
      const b = state.bookings.find(b => b.id === action.payload);
      if (b) b.status = 'cancelled';
    },
    resetBooking: (state) => {
      state.selectedBus = null;
      state.selectedSeats = [];
      state.passengers = [];
      state.boardingPoint = '';
      state.droppingPoint = '';
      state.seatLockTimer = 300;
      state.bookingStatus = 'idle';
    },
  },
});

export const {
  setSelectedBus, toggleSeat, setPassengers, setBoardingPoint, setDroppingPoint,
  decrementTimer, resetTimer, setBookingStatus, setCurrentBooking, cancelBooking, resetBooking,
} = bookingSlice.actions;
export default bookingSlice.reducer;
