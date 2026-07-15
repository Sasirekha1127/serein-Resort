import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { bookingService } from '../services/bookingService';
import { useAuth } from './AuthContext';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const { user, isAuthenticated } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Helper to normalize the backend response to the frontend's expected properties
  const normalizeBooking = (b) => ({
    ...b,
    id: b._id,
    roomId: b.roomId?._id || b.roomId,
    roomName: b.roomId?.name || b.roomName,
    image: b.roomId?.image || b.image,
    roomType: b.roomId?.type || b.roomType,
    checkIn: b.checkInDate || b.checkIn,
    checkOut: b.checkOutDate || b.checkOut,
    status: b.status === 'booked' ? 'Confirmed' : b.status === 'cancelled' ? 'Cancelled' : b.status,
  });

  // Fetch the current user's bookings from the backend
  const fetchBookings = useCallback(async () => {
    if (!isAuthenticated || !user?.token) return;
    setLoading(true);
    setError(null);
    try {
      const data = await bookingService.getUserBookings(user.token);
      setBookings(data.map(normalizeBooking));
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load bookings.');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user?.token]);

  // Auto-fetch whenever the user logs in
  useEffect(() => {
    if (isAuthenticated) {
      fetchBookings();
    } else {
      setBookings([]);
    }
  }, [isAuthenticated, fetchBookings]);

  // POST /api/bookings
  const addBooking = async (data) => {
    if (!user?.token) throw new Error('Not authenticated');
    const newBooking = await bookingService.createBooking(data, user.token);
    const normalized = normalizeBooking(newBooking);
    // Optimistically prepend so the list updates instantly
    setBookings((prev) => [normalized, ...prev]);
    return normalized;
  };

  // DELETE /api/bookings/:id
  const cancelBooking = async (id) => {
    if (!user?.token) throw new Error('Not authenticated');
    await bookingService.cancelBooking(id, user.token);
    // Reflect cancellation locally matching the "Cancelled" normalized status
    setBookings((prev) =>
      prev.map((b) => (b.id === id || b._id === id ? { ...b, status: 'Cancelled' } : b))
    );
  };

  return (
    <BookingContext.Provider
      value={{ bookings, loading, error, fetchBookings, addBooking, cancelBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
};
