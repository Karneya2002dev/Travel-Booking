import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { setCoupon, setDiscount, setPaymentStatus, resetPayment } from '@/store/paymentSlice';
import { setCurrentBooking, setBookingStatus, resetBooking } from '@/store/bookingSlice';
import { coupons } from '@/constants/mockData';
import { Tag, CreditCard, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Payment = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedBus, selectedSeats, passengers, boardingPoint, droppingPoint } = useAppSelector(s => s.booking);
  const { coupon, discount, paymentStatus } = useAppSelector(s => s.payment);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!selectedBus || selectedSeats.length === 0) {
    navigate('/search');
    return null;
  }

  const subtotal = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  const total = Math.max(0, subtotal - discount);

  const applyCoupon = () => {
    const found = coupons.find(c => c.code === couponInput.toUpperCase());
    if (!found) {
      setCouponError('Invalid coupon code');
      return;
    }
    if (subtotal < found.minAmount) {
      setCouponError(`Min order ₹${found.minAmount}`);
      return;
    }
    const disc = found.type === 'percentage'
      ? Math.min(subtotal * found.discount / 100, found.maxDiscount)
      : found.discount;
    dispatch(setCoupon(found.code));
    dispatch(setDiscount(disc));
    setCouponError('');
  };

  const handlePayment = () => {
    dispatch(setPaymentStatus('processing'));
    setTimeout(() => {
      const pnr = 'PNR' + Math.random().toString(36).substring(2, 9).toUpperCase();
      dispatch(setCurrentBooking({
        id: Date.now().toString(),
        pnr,
        busId: selectedBus.id,
        busName: selectedBus.name,
        operator: selectedBus.operator,
        from: '',
        to: '',
        date: new Date().toISOString().split('T')[0],
        departureTime: selectedBus.departureTime,
        arrivalTime: selectedBus.arrivalTime,
        passengers,
        totalAmount: total,
        status: 'confirmed',
        boardingPoint,
        droppingPoint,
        bookedAt: new Date().toISOString(),
      }));
      dispatch(setBookingStatus('confirmed'));
      dispatch(setPaymentStatus('success'));
    }, 2500);
  };

  if (paymentStatus === 'success') {
    return (
      <div className="container py-16">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md mx-auto bg-card rounded-2xl border p-8 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <h2 className="text-xl font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-sm text-muted-foreground mb-6">Your ticket has been booked successfully</p>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/ticket')}
              className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm"
            >
              View Ticket
            </button>
            <button
              onClick={() => {
                dispatch(resetBooking());
                dispatch(resetPayment());
                navigate('/');
              }}
              className="w-full py-3 bg-secondary text-secondary-foreground rounded-xl font-semibold text-sm"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container py-6 max-w-3xl">
      <h2 className="text-lg font-bold mb-6">Payment</h2>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-4">
          {/* Coupon */}
          <div className="bg-card rounded-xl border p-4">
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4 text-primary" /> Apply Coupon
            </h4>
            <div className="flex gap-2">
              <input
                value={couponInput}
                onChange={e => setCouponInput(e.target.value)}
                placeholder="Enter coupon code"
                className="flex-1 px-3 py-2.5 rounded-lg bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button
                onClick={applyCoupon}
                className="px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold"
              >
                Apply
              </button>
            </div>
            {couponError && <p className="text-xs text-destructive mt-1">{couponError}</p>}
            {coupon && (
              <p className="text-xs text-success mt-1">Coupon {coupon} applied! You save ₹{discount}</p>
            )}
            <div className="flex gap-2 mt-2">
              {coupons.map(c => (
                <button
                  key={c.code}
                  onClick={() => setCouponInput(c.code)}
                  className="px-2 py-1 text-xs rounded bg-secondary hover:bg-primary/10 transition-colors"
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="bg-card rounded-xl border p-4">
            <h4 className="text-sm font-semibold mb-3">Order Summary</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({selectedSeats.length} seats)</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-success">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <hr />
              <div className="flex justify-between font-bold text-base">
                <span>Total</span>
                <span className="text-primary">₹{total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pay button */}
        <div className="w-full lg:w-72">
          <div className="bg-card rounded-xl border p-5 sticky top-24">
            <button
              onClick={handlePayment}
              disabled={paymentStatus === 'processing'}
              className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-60"
            >
              {paymentStatus === 'processing' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" /> Pay ₹{total}
                </>
              )}
            </button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Secure mock payment. No real charges.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
