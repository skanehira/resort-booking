import { createContext, useContext, useState, type ReactNode } from "react";
import type {
  BookingState,
  Hotel,
  Room,
  Plan,
  GuestCount,
  ContactInfo,
  PaymentInfo,
} from "../types";

interface BookingContextType {
  booking: BookingState;
  setHotel: (hotel: Hotel | null) => void;
  setRoom: (room: Room | null) => void;
  setPlan: (plan: Plan | null) => void;
  setDates: (checkIn: string | null, checkOut: string | null) => void;
  setGuests: (guests: GuestCount) => void;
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
  contact: null,
  payment: null,
  couponCode: null,
  totalPrice: 0,
};

const BookingContext = createContext<BookingContextType | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<BookingState>(initialBookingState);

  const setHotel = (hotel: Hotel | null) => {
    setBooking((prev) => ({ ...prev, hotel }));
  };

  const setRoom = (room: Room | null) => {
    setBooking((prev) => ({ ...prev, room }));
  };

  const setPlan = (plan: Plan | null) => {
    setBooking((prev) => ({ ...prev, plan }));
  };

  const setDates = (checkInDate: string | null, checkOutDate: string | null) => {
    setBooking((prev) => ({ ...prev, checkInDate, checkOutDate }));
  };

  const setGuests = (guests: GuestCount) => {
    setBooking((prev) => ({ ...prev, guests }));
  };

  const setContact = (contact: ContactInfo | null) => {
    setBooking((prev) => ({ ...prev, contact }));
  };

  const setPayment = (payment: PaymentInfo | null) => {
    setBooking((prev) => ({ ...prev, payment }));
  };

  const setCouponCode = (couponCode: string | null) => {
    setBooking((prev) => ({ ...prev, couponCode }));
  };

  const setTotalPrice = (totalPrice: number) => {
    setBooking((prev) => ({ ...prev, totalPrice }));
  };

  const resetBooking = () => {
    setBooking(initialBookingState);
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        setHotel,
        setRoom,
        setPlan,
        setDates,
        setGuests,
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
