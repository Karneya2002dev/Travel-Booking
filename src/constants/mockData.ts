import { Bus, City, Coupon, Booking } from '@/types';

export const cities: City[] = [
  { id: '1', name: 'Mumbai', state: 'Maharashtra' },
  { id: '2', name: 'Pune', state: 'Maharashtra' },
  { id: '3', name: 'Bangalore', state: 'Karnataka' },
  { id: '4', name: 'Chennai', state: 'Tamil Nadu' },
  { id: '5', name: 'Delhi', state: 'Delhi' },
  { id: '6', name: 'Hyderabad', state: 'Telangana' },
  { id: '7', name: 'Goa', state: 'Goa' },
  { id: '8', name: 'Ahmedabad', state: 'Gujarat' },
  { id: '9', name: 'Jaipur', state: 'Rajasthan' },
  { id: '10', name: 'Kolkata', state: 'West Bengal' },
];

export const popularRoutes = [
  { from: 'Mumbai', to: 'Pune', price: 350, buses: 120 },
  { from: 'Bangalore', to: 'Chennai', price: 550, buses: 85 },
  { from: 'Delhi', to: 'Jaipur', price: 450, buses: 95 },
  { from: 'Hyderabad', to: 'Bangalore', price: 700, buses: 72 },
  { from: 'Mumbai', to: 'Goa', price: 800, buses: 60 },
  { from: 'Chennai', to: 'Bangalore', price: 500, buses: 90 },
];

const createSeatLayout = (type: string) => {
  const isSleeper = type.includes('Sleeper');
  const rows = isSleeper ? 8 : 10;
  const lower: any[][] = [];

  for (let r = 0; r < rows; r++) {
    const cols = isSleeper ? 3 : 4;
    const row: any[] = [];
    for (let c = 0; c < cols; c++) {
      if (!isSleeper && c === 2 && r < rows) {
        // aisle gap for seater - skip by using null placeholder handled in component
      }
      const seatNum = `${String.fromCharCode(65 + c)}${r + 1}`;
      row.push({
        id: `lower-${seatNum}`,
        number: seatNum,
        type: isSleeper ? 'sleeper' : 'seater',
        status: Math.random() > 0.3 ? 'available' : 'booked',
        price: isSleeper ? 800 : 500,
      });
    }
    lower.push(row);
  }

  return { lower };
};

export const buses: Bus[] = [
  {
    id: '1', name: 'Neeta Travels', operator: 'Neeta Multiaxle', type: 'AC Sleeper',
    departureTime: '21:00', arrivalTime: '05:30', duration: '8h 30m', price: 850,
    availableSeats: 18, totalSeats: 30, rating: 4.3, reviewCount: 2345,
    amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle'],
    boardingPoints: [
      { id: 'b1', name: 'Dadar', time: '21:00', address: 'Dadar TT, Mumbai' },
      { id: 'b2', name: 'Borivali', time: '22:00', address: 'Borivali Station, Mumbai' },
    ],
    droppingPoints: [
      { id: 'd1', name: 'Shivaji Nagar', time: '05:00', address: 'Shivaji Nagar Bus Stand, Pune' },
      { id: 'd2', name: 'Swargate', time: '05:30', address: 'Swargate Bus Stand, Pune' },
    ],
    seatLayout: createSeatLayout('AC Sleeper'),
  },
  {
    id: '2', name: 'VRL Travels', operator: 'VRL Logistics', type: 'Volvo AC',
    departureTime: '22:30', arrivalTime: '06:00', duration: '7h 30m', price: 650,
    availableSeats: 22, totalSeats: 40, rating: 4.1, reviewCount: 1890,
    amenities: ['Charging Point', 'Water Bottle', 'Reading Light'],
    boardingPoints: [
      { id: 'b3', name: 'Andheri', time: '22:30', address: 'Andheri East, Mumbai' },
      { id: 'b4', name: 'Thane', time: '23:15', address: 'Thane Station, Mumbai' },
    ],
    droppingPoints: [
      { id: 'd3', name: 'Hinjewadi', time: '05:30', address: 'Hinjewadi Phase 1, Pune' },
      { id: 'd4', name: 'Wakad', time: '05:45', address: 'Wakad Bridge, Pune' },
    ],
    seatLayout: createSeatLayout('Volvo AC'),
  },
  {
    id: '3', name: 'Orange Travels', operator: 'Orange Tours', type: 'Non-AC Seater',
    departureTime: '23:00', arrivalTime: '07:00', duration: '8h 00m', price: 380,
    availableSeats: 28, totalSeats: 48, rating: 3.8, reviewCount: 1200,
    amenities: ['Water Bottle'],
    boardingPoints: [
      { id: 'b5', name: 'Sion', time: '23:00', address: 'Sion Circle, Mumbai' },
    ],
    droppingPoints: [
      { id: 'd5', name: 'Pune Station', time: '07:00', address: 'Pune Railway Station' },
    ],
    seatLayout: createSeatLayout('Non-AC Seater'),
  },
  {
    id: '4', name: 'SRS Travels', operator: 'SRS Group', type: 'AC Seater',
    departureTime: '06:00', arrivalTime: '10:30', duration: '4h 30m', price: 450,
    availableSeats: 15, totalSeats: 36, rating: 4.5, reviewCount: 3100,
    amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'Snacks'],
    boardingPoints: [
      { id: 'b6', name: 'Dadar', time: '06:00', address: 'Dadar TT, Mumbai' },
    ],
    droppingPoints: [
      { id: 'd6', name: 'Swargate', time: '10:30', address: 'Swargate, Pune' },
    ],
    seatLayout: createSeatLayout('AC Seater'),
  },
  {
    id: '5', name: 'Shivneri Deluxe', operator: 'MSRTC', type: 'Volvo AC',
    departureTime: '07:30', arrivalTime: '11:30', duration: '4h 00m', price: 550,
    availableSeats: 10, totalSeats: 43, rating: 4.6, reviewCount: 5200,
    amenities: ['WiFi', 'Charging Point', 'Water Bottle', 'Blanket', 'Entertainment'],
    boardingPoints: [
      { id: 'b7', name: 'Mumbai Central', time: '07:30', address: 'Mumbai Central Bus Depot' },
    ],
    droppingPoints: [
      { id: 'd7', name: 'Shivaji Nagar', time: '11:30', address: 'Shivaji Nagar, Pune' },
    ],
    seatLayout: createSeatLayout('Volvo AC'),
  },
];

export const coupons: Coupon[] = [
  { code: 'FIRST50', discount: 50, type: 'percentage', minAmount: 300, maxDiscount: 200 },
  { code: 'SAVE100', discount: 100, type: 'flat', minAmount: 500, maxDiscount: 100 },
  { code: 'TRAVEL20', discount: 20, type: 'percentage', minAmount: 400, maxDiscount: 150 },
];

export const mockBookings: Booking[] = [
  {
    id: 'bk1', pnr: 'PNR7829341', busId: '1', busName: 'Neeta Travels', operator: 'Neeta Multiaxle',
    from: 'Mumbai', to: 'Pune', date: '2026-03-01', departureTime: '21:00', arrivalTime: '05:30',
    passengers: [{ name: 'Rahul Sharma', age: 28, gender: 'male', seatNumber: 'A3' }],
    totalAmount: 850, status: 'confirmed', boardingPoint: 'Dadar', droppingPoint: 'Swargate',
    bookedAt: '2026-02-20',
  },
  {
    id: 'bk2', pnr: 'PNR4521098', busId: '2', busName: 'VRL Travels', operator: 'VRL Logistics',
    from: 'Bangalore', to: 'Chennai', date: '2026-02-15', departureTime: '22:30', arrivalTime: '06:00',
    passengers: [{ name: 'Rahul Sharma', age: 28, gender: 'male', seatNumber: 'B2' }],
    totalAmount: 650, status: 'completed', boardingPoint: 'Majestic', droppingPoint: 'Koyambedu',
    bookedAt: '2026-02-10',
  },
];
