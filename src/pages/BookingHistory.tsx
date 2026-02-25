import { useAppSelector, useAppDispatch } from '@/hooks/useAppDispatch';
import { cancelBooking } from '@/store/bookingSlice';
import { mockBookings } from '@/constants/mockData';
import { Calendar, MapPin, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const BookingHistory = () => {
  const dispatch = useAppDispatch();
  const reduxBookings = useAppSelector(s => s.booking.bookings);
  const allBookings = [...mockBookings, ...reduxBookings];

  const upcoming = allBookings.filter(b => b.status === 'confirmed');
  const past = allBookings.filter(b => b.status !== 'confirmed');

  const Section = ({ title, bookings }: { title: string; bookings: typeof allBookings }) => (
    <div className="mb-8">
      <h3 className="font-semibold text-sm text-muted-foreground mb-3">{title}</h3>
      {bookings.length === 0 ? (
        <p className="text-sm text-muted-foreground">No bookings</p>
      ) : (
        <div className="space-y-3">
          {bookings.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-xl border p-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-sm">{b.busName}</h4>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      b.status === 'confirmed' ? 'bg-success/10 text-success'
                      : b.status === 'cancelled' ? 'bg-destructive/10 text-destructive'
                      : 'bg-muted text-muted-foreground'
                    }`}>
                      {b.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{b.from} → {b.to}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{b.date}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">PNR: {b.pnr}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-primary">₹{b.totalAmount}</span>
                  {b.status === 'confirmed' && (
                    <button
                      onClick={() => dispatch(cancelBooking(b.id))}
                      className="px-3 py-1.5 text-xs font-medium text-destructive bg-destructive/10 rounded-lg flex items-center gap-1 hover:bg-destructive/20 transition-colors"
                    >
                      <XCircle className="w-3 h-3" /> Cancel
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="container py-6 max-w-3xl">
      <h2 className="text-lg font-bold mb-6">My Bookings</h2>
      <Section title="Upcoming" bookings={upcoming} />
      <Section title="Past Bookings" bookings={past} />
    </div>
  );
};

export default BookingHistory;
