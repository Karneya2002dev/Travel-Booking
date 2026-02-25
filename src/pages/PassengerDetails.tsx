import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { setPassengers, setBoardingPoint, setDroppingPoint } from '@/store/bookingSlice';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ArrowLeft, User, Mail, Phone } from 'lucide-react';
import { Passenger } from '@/types';
import { motion } from 'framer-motion';

const PassengerDetails = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedBus, selectedSeats, boardingPoint, droppingPoint } = useAppSelector(s => s.booking);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [passengers, setLocalPassengers] = useState<Passenger[]>(
    selectedSeats.map(s => ({ name: '', age: 0, gender: 'male' as const, seatNumber: s.number }))
  );

  if (!selectedBus || selectedSeats.length === 0) {
    navigate('/search');
    return null;
  }

  const updatePassenger = (idx: number, field: keyof Passenger, value: any) => {
    const updated = [...passengers];
    (updated[idx] as any)[field] = value;
    setLocalPassengers(updated);
  };

  const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  const handleContinue = () => {
    if (passengers.some(p => !p.name || !p.age) || !boardingPoint || !droppingPoint || !email || !phone) return;
    dispatch(setPassengers(passengers));
    navigate('/payment');
  };

  return (
    <div className="container py-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to seat selection
      </button>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-lg font-bold mb-4">Passenger Details</h2>

            {passengers.map((p, i) => (
              <div key={i} className="bg-card rounded-xl border p-4 mb-4">
                <h4 className="text-sm font-semibold mb-3">
                  Passenger {i + 1} — Seat {p.seatNumber}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Full Name</label>
                    <input
                      value={p.name}
                      onChange={e => updatePassenger(i, 'name', e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="Enter name"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Age</label>
                    <input
                      type="number"
                      value={p.age || ''}
                      onChange={e => updatePassenger(i, 'age', Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-lg bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="Age"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">Gender</label>
                    <select
                      value={p.gender}
                      onChange={e => updatePassenger(i, 'gender', e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-secondary text-sm border-0 outline-none"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}

            {/* Contact Info */}
            <div className="bg-card rounded-xl border p-4">
              <h4 className="text-sm font-semibold mb-3">Contact Information</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Email address"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Phone number"
                  />
                </div>
              </div>
            </div>

            {/* Boarding & Dropping Points */}
            <div className="bg-card rounded-xl border p-4 mt-4">
              <h4 className="text-sm font-semibold mb-3">Pick-up & Drop-off</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Boarding Point</label>
                  <select
                    value={boardingPoint}
                    onChange={e => dispatch(setBoardingPoint(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-lg bg-secondary text-sm border-0 outline-none"
                  >
                    <option value="">Select boarding point</option>
                    {selectedBus.boardingPoints.map(bp => (
                      <option key={bp.id} value={bp.name}>{bp.name} — {bp.time}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Dropping Point</label>
                  <select
                    value={droppingPoint}
                    onChange={e => dispatch(setDroppingPoint(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-lg bg-secondary text-sm border-0 outline-none"
                  >
                    <option value="">Select dropping point</option>
                    {selectedBus.droppingPoints.map(dp => (
                      <option key={dp.id} value={dp.name}>{dp.name} — {dp.time}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-card rounded-xl border p-5 sticky top-24">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Bus</span>
                <span className="font-medium">{selectedBus.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Seats</span>
                <span>{selectedSeats.map(s => s.number).join(', ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Passengers</span>
                <span>{selectedSeats.length}</span>
              </div>
              <hr />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-primary">₹{totalPrice}</span>
              </div>
            </div>
            <button
              onClick={handleContinue}
              className="w-full mt-4 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassengerDetails;
