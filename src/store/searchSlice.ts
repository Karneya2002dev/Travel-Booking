import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Bus, SearchFilters } from '@/types';

interface SearchState {
  from: string;
  to: string;
  date: string;
  results: Bus[];
  filters: SearchFilters;
  loading: boolean;
}

const initialState: SearchState = {
  from: '',
  to: '',
  date: '',
  results: [],
  filters: {
    busType: [],
    departureTime: [],
    priceRange: [0, 2000],
    rating: 0,
    sortBy: 'price_low',
  },
  loading: false,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setSearchParams: (state, action: PayloadAction<{ from: string; to: string; date: string }>) => {
      state.from = action.payload.from;
      state.to = action.payload.to;
      state.date = action.payload.date;
    },
    setResults: (state, action: PayloadAction<Bus[]>) => {
      state.results = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<SearchFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    swapCities: (state) => {
      const temp = state.from;
      state.from = state.to;
      state.to = temp;
    },
  },
});

export const { setSearchParams, setResults, setFilters, setLoading, swapCities } = searchSlice.actions;
export default searchSlice.reducer;
