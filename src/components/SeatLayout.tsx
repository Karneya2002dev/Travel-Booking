import { Seat as SeatType } from '@/types';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { toggleSeat } from '@/store/bookingSlice';
import { motion } from 'framer-motion';

interface SeatLayoutProps {
  layout: SeatType[][];
  isSleeper?: boolean;
}

const SeatIcon = ({ seat }: { seat: SeatType }) => {
  const { selectedSeats } = useAppSelector(s => s.booking);
  const dispatch = useAppDispatch();
  const isSelected = selectedSeats.some(s => s.id === seat.id);
  const isBooked = seat.status === 'booked';

  const bg = isBooked
    ? 'bg-seat-booked cursor-not-allowed opacity-60'
    : isSelected
    ? 'bg-seat-selected'
    : 'bg-seat-available hover:opacity-80 cursor-pointer';

  return (
    <motion.button
      whileTap={!isBooked ? { scale: 0.9 } : undefined}
      disabled={isBooked}
      onClick={() => !isBooked && dispatch(toggleSeat(seat))}
      className={`${bg} rounded-md flex items-center justify-center text-xs font-semibold text-primary-foreground transition-all`}
      style={{ width: seat.type === 'sleeper' ? 64 : 36, height: seat.type === 'sleeper' ? 32 : 36 }}
      title={`${seat.number} - ₹${seat.price}`}
    >
      {seat.number}
    </motion.button>
  );
};

const SeatLayout = ({ layout, isSleeper }: SeatLayoutProps) => {
  return (
    <div className="bg-card rounded-xl border p-5">
      <div className="flex items-center gap-4 mb-4">
        <span className="flex items-center gap-1.5 text-xs">
          <span className="w-4 h-4 rounded bg-seat-available" /> Available
        </span>
        <span className="flex items-center gap-1.5 text-xs">
          <span className="w-4 h-4 rounded bg-seat-booked opacity-60" /> Booked
        </span>
        <span className="flex items-center gap-1.5 text-xs">
          <span className="w-4 h-4 rounded bg-seat-selected" /> Selected
        </span>
      </div>

      <div className="border rounded-xl p-4 bg-secondary/30">
        {/* Driver indicator */}
        <div className="flex justify-end mb-3">
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground">
            D
          </div>
        </div>

        <div className="space-y-2">
          {layout.map((row, rIdx) => (
            <div key={rIdx} className="flex items-center gap-2 justify-center">
              {row.map((seat, cIdx) => (
                <div key={seat.id}>
                  {/* Add aisle gap */}
                  {!isSleeper && cIdx === 2 && <div className="w-6" />}
                  <SeatIcon seat={seat} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SeatLayout;
