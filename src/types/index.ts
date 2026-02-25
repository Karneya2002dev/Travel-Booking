export interface City {
  id: string;
  name: string;
  state: string;
}

export interface Bus {
  id: string;
  name: string;
  operator: string;
  type: 'AC Sleeper' | 'AC Seater' | 'Non-AC Sleeper' | 'Non-AC Seater' | 'Volvo AC';
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  availableSeats: number;
  totalSeats: number;
  rating: number;
  reviewCount: number;
  amenities: string[];
  boardingPoints: BoardingPoint[];
  droppingPoints: BoardingPoint[];
  seatLayout: SeatLayout;
}

export interface BoardingPoint {
  id: string;
  name: string;
  time: string;
  address: string;
}

export interface SeatLayout {
  lower: Seat[][];
  upper?: Seat[][];
}

export interface Seat {
  id: string;
  number: string;
  type: 'seater' | 'sleeper';
  status: 'available' | 'booked';
  price: number;
}

export interface Passenger {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  seatNumber: string;
}

export interface Booking {
  id: string;
  pnr: string;
  busId: string;
  busName: string;
  operator: string;
  from: string;
  to: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  passengers: Passenger[];
  totalAmount: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  boardingPoint: string;
  droppingPoint: string;
  bookedAt: string;
}

export interface Coupon {
  code: string;
  discount: number;
  type: 'percentage' | 'flat';
  minAmount: number;
  maxDiscount: number;
}

export interface SearchFilters {
  busType: string[];
  departureTime: string[];
  priceRange: [number, number];
  rating: number;
  sortBy: 'price_low' | 'price_high' | 'departure' | 'duration' | 'rating';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
}
