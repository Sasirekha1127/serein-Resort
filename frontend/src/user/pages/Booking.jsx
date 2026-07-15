import { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Users, ShieldCheck, ArrowLeft, CreditCard, Smartphone, Landmark, Coins, Info } from 'lucide-react';
import { roomService } from '../../services/roomService';
import { useBooking } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency, nightsBetween } from '../../utils/formatters';
import Loader from '../../components/Loader';
import Input from '../../components/Input';
import Button from '../../components/Button';

/**
 * Redesigned Confirm Booking (Checkout) Page.
 * Removed card-based box layouts. Styled with a spacious split-pane design,
 * clean typography, clear section separators, and a sticky invoice panel on desktop.
 */
export default function Booking() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { addBooking } = useBooking();
  const { showToast } = useToast();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [guestName, setGuestName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Payment states
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentData, setPaymentData] = useState({
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    upiId: '',
    bank: '',
  });

  const checkIn = params.get('checkIn') || '';
  const checkOut = params.get('checkOut') || '';
  const guests = Number(params.get('guests') || 2);
  const nights = nightsBetween(checkIn, checkOut);

  useEffect(() => {
    roomService.getById(id).then((data) => {
      setRoom(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader label="Preparing Your Booking" fullScreen />;
  if (!room) return null;

  // Calculation details
  const subtotal = nights * room.price;
  const taxes = subtotal * 0.10; // 10% Taxes
  const serviceCharge = 500; // Flat INR 500 Service Charge
  const grandTotal = subtotal + taxes + serviceCharge;

  const validate = () => {
    const next = {};
    if (!guestName.trim()) next.guestName = 'Name is required.';
    if (!email.trim()) next.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.';

    if (paymentMethod === 'card') {
      if (!paymentData.cardName.trim()) next.cardName = 'This field is required.';
      const rawCard = paymentData.cardNumber.replace(/\s+/g, '');
      if (rawCard.length !== 16 || !/^\d+$/.test(rawCard)) next.cardNumber = 'This field is required.';
      if (!/^\d{2}\/\d{2}$/.test(paymentData.cardExpiry)) next.cardExpiry = 'This field is required.';
      else {
        const [m] = paymentData.cardExpiry.split('/');
        const month = parseInt(m);
        if (month < 1 || month > 12) next.cardExpiry = 'Invalid month.';
      }
      if (paymentData.cardCvv.length !== 3 || !/^\d+$/.test(paymentData.cardCvv)) next.cardCvv = 'This field is required.';
    } else if (paymentMethod === 'upi') {
      if (!paymentData.upiId.trim() || !paymentData.upiId.includes('@')) next.upiId = 'This field is required.';
    } else if (paymentMethod === 'netbanking') {
      if (!paymentData.bank) next.bank = 'This field is required.';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleConfirm = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      showToast('Please sign in to confirm your booking.', 'info');
      navigate('/login');
      return;
    }

    if (!validate()) return;

    setSubmitting(true);
    try {
      await addBooking({
        roomId: room._id,
        checkInDate: checkIn,
        checkOutDate: checkOut,
      });
      showToast('Booking confirmed successfully! We look forward to welcoming you to Serein Resort.', 'success');
      navigate('/my-bookings');
    } catch (err) {
      showToast(
        err?.response?.data?.message || 'Booking failed. Please try again.',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const setPaymentField = (field, value) => {
    setPaymentData({ ...paymentData, [field]: value });
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-5 sm:px-8">
      {/* Back Button */}
      <Link to={`/rooms/${id}`} className="inline-flex items-center gap-2 text-sm text-ink-700 hover:text-ink-950 mb-8 transition-colors">
        <ArrowLeft size={16} /> Back to Accommodations
      </Link>

      {/* Page Title Header */}
      <div className="relative pb-6 mb-12 border-b border-ivory-300">
        <h1 className="font-display text-3xl sm:text-5xl text-ink-950">Complete Your Reservation</h1>
        <p className="text-sm text-ink-800 mt-2">Confirm booking information and verify payment configuration to lock your stay.</p>
      </div>

      {/* Redesigned Clean Grid - Left input column, Right invoice summary column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Side: Guest details and Payment sections (card-free flow) */}
        <form onSubmit={handleConfirm} noValidate className="lg:col-span-7 space-y-10">

          {/* Guest Details Section */}
          <div className="space-y-4">
            <div className="border-b border-ivory-300/40 pb-3">
              <h2 className="font-display text-xl text-ink-950">1. Guest Information</h2>
              <p className="text-xs text-ink-800 mt-1">Please provide checkout and contact information below.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Full Name" value={guestName} onChange={(e) => { setGuestName(e.target.value); if (errors.guestName) setErrors(prev => ({ ...prev, guestName: '' })); }} error={errors.guestName} />
              <Input label="Email Address" type="email" value={email} onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({ ...prev, email: '' })); }} error={errors.email} />
            </div>
          </div>

          {/* Payment Section */}
          <div className="space-y-6 pt-4">
            <div className="border-b border-ivory-300/40 pb-3">
              <h2 className="font-display text-xl text-ink-950">2. Guarantee Payment method</h2>
              <p className="text-xs text-ink-800 mt-1">Choose your preferred transaction configuration to proceed.</p>
            </div>

            {/* Selectable Payment Cards (Card-free look: clean outline buttons) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col gap-2 relative cursor-pointer focus:outline-none ${paymentMethod === 'card'
                  ? 'border-gold-500 bg-gold-500/5 text-gold-600 ring-2 ring-gold-500/10'
                  : 'border-ivory-300 bg-transparent hover:border-gold-400 text-ink-800'
                  }`}
              >
                <CreditCard size={18} className={paymentMethod === 'card' ? 'text-gold-600' : 'text-ink-700'} />
                <span className="text-xs font-bold uppercase tracking-wider text-ink-950 mt-1">Card details</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col gap-2 relative cursor-pointer focus:outline-none ${paymentMethod === 'upi'
                  ? 'border-gold-500 bg-gold-500/5 text-gold-600 ring-2 ring-gold-500/10'
                  : 'border-ivory-300 bg-transparent hover:border-gold-400 text-ink-800'
                  }`}
              >
                <Smartphone size={18} className={paymentMethod === 'upi' ? 'text-gold-600' : 'text-ink-700'} />
                <span className="text-xs font-bold uppercase tracking-wider text-ink-950 mt-1">UPI Pay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col gap-2 relative cursor-pointer focus:outline-none ${paymentMethod === 'netbanking'
                  ? 'border-gold-500 bg-gold-500/5 text-gold-600 ring-2 ring-gold-500/10'
                  : 'border-ivory-300 bg-transparent hover:border-gold-400 text-ink-800'
                  }`}
              >
                <Landmark size={18} className={paymentMethod === 'netbanking' ? 'text-gold-600' : 'text-ink-700'} />
                <span className="text-xs font-bold uppercase tracking-wider text-ink-950 mt-1">Net banking</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('resort')}
                className={`p-4 rounded-xl border text-left transition-all duration-300 flex flex-col gap-2 relative cursor-pointer focus:outline-none ${paymentMethod === 'resort'
                  ? 'border-gold-500 bg-gold-500/5 text-gold-600 ring-2 ring-gold-500/10'
                  : 'border-ivory-300 bg-transparent hover:border-gold-400 text-ink-800'
                  }`}
              >
                <Coins size={18} className={paymentMethod === 'resort' ? 'text-gold-600' : 'text-ink-700'} />
                <span className="text-xs font-bold uppercase tracking-wider text-ink-950 mt-1">Pay at Resort</span>
              </button>
            </div>

            {/* Dynamic Form inputs */}
            <div className="mt-2">
              <AnimatePresence mode="wait">
                {paymentMethod === 'card' && (
                  <motion.div
                    key="checkout-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <Input
                      label="Cardholder Name"
                      placeholder="e.g. Jane Doe"
                      value={paymentData.cardName}
                      onChange={(e) => setPaymentField('cardName', e.target.value)}
                      error={errors.cardName}
                    />
                    <Input
                      label="Card Number"
                      placeholder="0000 0000 0000 0000"
                      maxLength={19}
                      value={paymentData.cardNumber}
                      onChange={(e) => {
                        const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                        const formatted = v.match(/\d{1,4}/g)?.join(' ') || '';
                        setPaymentField('cardNumber', formatted);
                      }}
                      error={errors.cardNumber}
                    />
                    <Input
                      label="Expiry Date"
                      placeholder="MM/YY"
                      maxLength={5}
                      value={paymentData.cardExpiry}
                      onChange={(e) => {
                        let v = e.target.value.replace(/\//g, '').replace(/[^0-9]/gi, '');
                        if (v.length > 2) {
                          v = v.substring(0, 2) + '/' + v.substring(2, 4);
                        }
                        setPaymentField('cardExpiry', v);
                      }}
                      error={errors.cardExpiry}
                    />
                    <Input
                      label="CVV"
                      placeholder="123"
                      type="password"
                      maxLength={3}
                      value={paymentData.cardCvv}
                      onChange={(e) => {
                        const v = e.target.value.replace(/[^0-9]/gi, '');
                        setPaymentField('cardCvv', v);
                      }}
                      error={errors.cardCvv}
                    />
                  </motion.div>
                )}

                {paymentMethod === 'upi' && (
                  <motion.div
                    key="checkout-upi"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Input
                      label="UPI ID"
                      placeholder="e.g. username@bank"
                      value={paymentData.upiId}
                      onChange={(e) => setPaymentField('upiId', e.target.value)}
                      error={errors.upiId}
                    />
                  </motion.div>
                )}

                {paymentMethod === 'netbanking' && (
                  <motion.div
                    key="checkout-netbanking"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="w-full"
                  >
                    <label className="block text-sm font-medium text-ink-800 mb-1.5">
                      Select Your Bank
                    </label>
                    <div className="relative">
                      <select
                        value={paymentData.bank}
                        onChange={(e) => setPaymentField('bank', e.target.value)}
                        className={`w-full rounded-xl border bg-transparent px-4 py-3 text-ink-950 outline-none transition-all focus:border-gold-500 focus:ring-4 focus:ring-gold-500/15 appearance-none cursor-pointer text-sm font-medium ${errors.bank ? 'border-clay-500' : 'border-ivory-300'
                          }`}
                      >
                        <option value="">-- Choose Your Bank --</option>
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="State Bank of India">State Bank of India (SBI)</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                      </select>
                      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 border-l border-t border-ink-700/60 w-2 h-2 rotate-[135deg]" />
                    </div>
                    {errors.bank && <p className="mt-1.5 text-xs text-clay-600">{errors.bank}</p>}
                  </motion.div>
                )}

                {paymentMethod === 'resort' && (
                  <motion.div
                    key="checkout-resort"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-gold-400/25 bg-gold-400/5 p-4 text-sm gap-2 select-none"
                  >
                    <div className="flex items-center gap-2 text-gold-600 font-bold uppercase tracking-wider text-[11px] mb-1">
                      <Info size={14} /> Pay at Resort
                    </div>
                    <p className="text-ink-800/80 leading-relaxed text-[12px]">
                      Your payment will be collected during check-in at Serein Resort. No online payment is required.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Action Trigger Block */}
          <div className="pt-6 border-t border-ivory-300/40 space-y-4">
            <Button type="submit" size="lg" fullWidth disabled={submitting}>
              {submitting ? 'Processing Accommodation...' : 'Pay & Confirm Booking'}
            </Button>

            <div className="flex items-start gap-2.5 text-xs text-ink-700 leading-relaxed">
              <ShieldCheck size={16} className="text-gold-600 shrink-0 mt-0.5" />
              <span>
                Demonstration checkout environment. Selected configuration is mock simulated testing and no real transactional assets will be processed.
              </span>
            </div>
          </div>
        </form>

        {/* Right Side: Sticky Booking Summary Panel (Cardless Design) */}
        <div className="lg:col-span-5 lg:pl-10 border-t lg:border-t-0 lg:border-l border-ivory-300 pt-10 lg:pt-0 space-y-6 lg:sticky lg:top-28">
          <div>
            <h2 className="font-display text-xl text-ink-950 mb-3 border-b border-ivory-300/40 pb-2">Reservation Summary</h2>
            <img src={room.image} alt={room.name} className="h-48 w-full object-cover rounded-2xl mb-4 shadow-soft" />
            <p className="text-[10px] uppercase tracking-widest text-gold-600 font-bold">{room.type}</p>
            <h3 className="font-display text-2xl text-ink-950 mt-0.5">{room.name}</h3>
          </div>

          <div className="space-y-3 text-sm text-ink-700 border-b border-ivory-300/40 pb-5">
            <div className="flex items-center gap-3">
              <CalendarDays size={16} className="text-gold-600 shrink-0" />
              <span>{checkIn || '—'} → {checkOut || '—'}</span>
            </div>
            <div className="flex items-center gap-3">
              <Users size={16} className="text-gold-600 shrink-0" />
              <span>{guests} Guests Checked</span>
            </div>
          </div>

          {/* Pricing Ledger */}
          <div className="space-y-3 text-sm text-ink-700">
            <div className="flex justify-between">
              <span>Room Rate</span>
              <span>{formatCurrency(room.price)} / night</span>
            </div>
            <div className="flex justify-between">
              <span>Number of Nights</span>
              <span>{nights} {nights === 1 ? 'night' : 'nights'}</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Room Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between border-t border-ivory-300/40 pt-2 text-xs">
              <span>Taxes (10%)</span>
              <span>{formatCurrency(taxes)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span>Service Charge</span>
              <span>{formatCurrency(serviceCharge)}</span>
            </div>

            <div className="flex justify-between font-display text-2xl text-gold-600 border-t border-ivory-300 mt-4 pt-3 uppercase tracking-wider font-semibold">
              <span>Grand Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
