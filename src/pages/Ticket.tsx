import { useAppSelector } from '@/hooks/useAppDispatch';
import { useNavigate } from 'react-router-dom';
import { Download, QrCode, MapPin, Clock, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Ticket = () => {
  const navigate = useNavigate();
  const { currentBooking } = useAppSelector(s => s.booking);

  if (!currentBooking) {
    navigate('/');
    return null;
  }

  const b = currentBooking;

  return (
    <div className="container py-8 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl border overflow-hidden"
      >
        {/* Header */}
        <div className="bg-primary p-6 text-primary-foreground">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">{b.busName}</h2>
              <p className="text-sm opacity-80">{b.operator}</p>
            </div>
            <div className="text-right">
              <p className="text-xs opacity-70">PNR</p>
              <p className="font-mono font-bold text-lg">{b.pnr}</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-5">
          {/* Route */}
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="font-bold text-xl">{b.departureTime}</p>
              <p className="text-xs text-muted-foreground">{b.boardingPoint}</p>
            </div>
            <div className="flex-1 flex items-center">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div className="flex-1 h-px bg-border mx-2 border-dashed border-t" />
              <div className="w-2 h-2 rounded-full bg-accent" />
            </div>
            <div className="text-center">
              <p className="font-bold text-xl">{b.arrivalTime}</p>
              <p className="text-xs text-muted-foreground">{b.droppingPoint}</p>
            </div>
          </div>

          {/* Date */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Date: {b.date}</span>
          </div>

          {/* Passengers */}
          <div>
            <h4 className="text-sm font-semibold mb-2">Passengers</h4>
            <div className="space-y-2">
              {b.passengers.map((p, i) => (
                <div key={i} className="flex items-center justify-between bg-secondary rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{p.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {p.age}y · {p.gender}
                    </span>
                  </div>
                  <span className="text-sm font-semibold">Seat {p.seatNumber}</span>
                </div>
              ))}
            </div>
          </div>

          {/* QR Mock */}
          <div className="flex items-center justify-center py-4">
            <div className="w-32 h-32 bg-secondary rounded-xl flex items-center justify-center">
              <QrCode className="w-16 h-16 text-muted-foreground" />
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between items-center border-t pt-4">
            <span className="font-semibold">Total Paid</span>
            <span className="text-xl font-bold text-primary">₹{b.totalAmount}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t flex gap-3">
          <button className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm flex items-center justify-center gap-2">
            <Download className="w-4 h-4" /> Download Ticket
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex-1 py-3 bg-secondary text-secondary-foreground rounded-xl font-semibold text-sm"
          >
            Back to Home
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Ticket;
