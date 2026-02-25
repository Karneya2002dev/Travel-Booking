import { Bus } from '@/types';
import { Star, Clock, MapPin, Wifi, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';

interface BusCardProps {
  bus: Bus;
  onViewSeats: (bus: Bus) => void;
}

const BusCard = ({ bus, onViewSeats }: BusCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-xl border p-4 md:p-5 hover-lift"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        {/* Bus info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-sm truncate">{bus.name}</h3>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
              {bus.type}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{bus.operator}</p>
        </div>

        {/* Times */}
        <div className="flex items-center gap-4 md:gap-8">
          <div className="text-center">
            <p className="font-bold text-lg">{bus.departureTime}</p>
            <p className="text-xs text-muted-foreground">Departure</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {bus.duration}
            </div>
            <div className="w-16 h-px bg-border relative">
              <div className="absolute -left-1 -top-1 w-2 h-2 rounded-full bg-primary" />
              <div className="absolute -right-1 -top-1 w-2 h-2 rounded-full bg-accent" />
            </div>
          </div>
          <div className="text-center">
            <p className="font-bold text-lg">{bus.arrivalTime}</p>
            <p className="text-xs text-muted-foreground">Arrival</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-success/10">
          <Star className="w-3.5 h-3.5 text-success fill-success" />
          <span className="text-sm font-semibold text-success">{bus.rating}</span>
          <span className="text-xs text-muted-foreground">({bus.reviewCount})</span>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center gap-4 md:flex-col md:items-end">
          <div className="text-right">
            <p className="text-xl font-bold text-primary">₹{bus.price}</p>
            <p className="text-xs text-muted-foreground">{bus.availableSeats} seats left</p>
          </div>
          <button
            onClick={() => onViewSeats(bus)}
            className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            View Seats
          </button>
        </div>
      </div>

      {/* Amenities */}
      <div className="flex items-center gap-3 mt-3 pt-3 border-t">
        {bus.amenities.slice(0, 4).map(a => (
          <span key={a} className="text-xs text-muted-foreground flex items-center gap-1">
            {a === 'WiFi' && <Wifi className="w-3 h-3" />}
            {a === 'Charging Point' && <Zap className="w-3 h-3" />}
            {a}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default BusCard;
