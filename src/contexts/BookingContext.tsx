import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type {
  BookingState,
  Hotel,
  Room,
  Plan,
  GuestCount,
  ContactInfo,
  PaymentInfo,
  ActivityReservation,
} from "../types";

interface BookingContextType {
  booking: BookingState;
  setHotel: (hotel: Hotel | null) => void;
  setRoom: (room: Room | null) => void;
  setPlan: (plan: Plan | null) => void;
  setDates: (checkIn: string | null, checkOut: string | null) => void;
  setGuests: (guests: GuestCount) => void;
  setActivities: (activities: ActivityReservation[]) => void;
  setContact: (contact: ContactInfo | null) => void;
  setPayment: (payment: PaymentInfo | null) => void;
  setCouponCode: (code: string | null) => void;
  setTotalPrice: (price: number) => void;
  resetBooking: () => void;
}

const initialBookingState: BookingState = {
  hotel: null,
  room: null,
  plan: null,
  checkInDate: null,
  checkOutDate: null,
  guests: { adults: 2, children: 0, infants: 0 },
  activities: [],
  contact: null,
  payment: null,
  couponCode: null,
  totalPrice: 0,
};

const BookingContext = createContext<BookingContextType | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<BookingState>(initialBookingState);

  const setHotel = useCallback((hotel: Hotel | null) => {
    setBooking((prev) => ({ ...prev, hotel }));
  }, []);

  const setRoom = useCallback((room: Room | null) => {
    setBooking((prev) => ({ ...prev, room }));
  }, []);

  const setPlan = useCallback((plan: Plan | null) => {
    setBooking((prev) => ({ ...prev, plan }));
  }, []);

  const setDates = useCallback((checkInDate: string | null, checkOutDate: string | null) => {
    setBooking((prev) => ({ ...prev, checkInDate, checkOutDate }));
  }, []);

  const setGuests = useCallback((guests: GuestCount) => {
    setBooking((prev) => ({ ...prev, guests }));
  }, []);

  const setActivities = useCallback((activities: ActivityReservation[]) => {
    setBooking((prev) => ({ ...prev, activities }));
  }, []);

  const setContact = useCallback((contact: ContactInfo | null) => {
    setBooking((prev) => ({ ...prev, contact }));
  }, []);

  const setPayment = useCallback((payment: PaymentInfo | null) => {
    setBooking((prev) => ({ ...prev, payment }));
  }, []);

  const setCouponCode = useCallback((couponCode: string | null) => {
    setBooking((prev) => ({ ...prev, couponCode }));
  }, []);

  const setTotalPrice = useCallback((totalPrice: number) => {
    setBooking((prev) => ({ ...prev, totalPrice }));
  }, []);

  const resetBooking = useCallback(() => {
    setBooking(initialBookingState);
  }, []);

  return (
    <BookingContext.Provider
      value={{
        booking,
        setHotel,
        setRoom,
        setPlan,
        setDates,
        setGuests,
        setActivities,
        setContact,
        setPayment,
        setCouponCode,
        setTotalPrice,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
