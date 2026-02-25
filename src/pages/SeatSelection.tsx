import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/hooks/useAppDispatch';
import SeatLayout from '@/components/SeatLayout';
import CountdownTimer from '@/components/CountdownTimer';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const SeatSelection = () => {
  const navigate = useNavigate();
  const { selectedBus, selectedSeats } = useAppSelector(s => s.booking);

  if (!selectedBus) {
    navigate('/search');
    return null;
  }

  const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const isSleeper = selectedBus.type.includes('Sleeper');

  return (
    <div className="container py-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to results
      </button>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Seat map */}
        <div className="flex-1">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold">{selectedBus.name}</h2>
                <p className="text-sm text-muted-foreground">{selectedBus.type} · {selectedBus.operator}</p>
              </div>
              <CountdownTimer />
            </div>
            <SeatLayout layout={selectedBus.seatLayout.lower} isSleeper={isSleeper} />
          </motion.div>
        </div>

        {/* Summary */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-card rounded-xl border p-5 sticky top-24">
            <h3 className="font-semibold mb-4">Booking Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Route</span>
                <span className="font-medium">{selectedBus.departureTime} → {selectedBus.arrivalTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span>{selectedBus.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Selected Seats</span>
                <span className="font-medium">
                  {selectedSeats.length > 0 ? selectedSeats.map(s => s.number).join(', ') : 'None'}
                </span>
              </div>
              <hr />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-primary">₹{totalPrice}</span>
              </div>
            </div>

            <button
              onClick={() => selectedSeats.length > 0 && navigate('/passenger-details')}
              disabled={selectedSeats.length === 0}
              className="w-full mt-4 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continue ({selectedSeats.length} seat{selectedSeats.length !== 1 ? 's' : ''})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
