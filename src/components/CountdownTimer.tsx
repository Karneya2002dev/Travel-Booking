import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { decrementTimer } from '@/store/bookingSlice';
import { Timer } from 'lucide-react';

const CountdownTimer = () => {
  const dispatch = useAppDispatch();
  const { seatLockTimer } = useAppSelector(s => s.booking);

  useEffect(() => {
    const interval = setInterval(() => dispatch(decrementTimer()), 1000);
    return () => clearInterval(interval);
  }, [dispatch]);

  const mins = Math.floor(seatLockTimer / 60);
  const secs = seatLockTimer % 60;
  const isLow = seatLockTimer < 60;

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold ${
      isLow ? 'bg-destructive/10 text-destructive' : 'bg-warning/10 text-warning'
    }`}>
      <Timer className="w-4 h-4 animate-pulse-dot" />
      <span>{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</span>
    </div>
  );
};

export default CountdownTimer;
