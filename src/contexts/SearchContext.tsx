import { createContext, useContext, useState, type ReactNode } from "react";
import type { SearchFilters, GuestCount, ExperienceType, RoomType, ViewType } from "../types";
import { addDays, formatDate } from "../utils/date";

interface SearchContextType {
  filters: SearchFilters;
  setHotelId: (hotelId: string | null) => void;
  setCheckInDate: (date: string | null) => void;
  setCheckOutDate: (date: string | null) => void;
  setGuests: (guests: GuestCount) => void;
  toggleExperience: (experience: ExperienceType) => void;
  setPriceRange: (min: number | null, max: number | null) => void;
  toggleRoomType: (roomType: RoomType) => void;
  setHasPrivateOnsen: (value: boolean | null) => void;
  toggleViewType: (viewType: ViewType) => void;
  resetFilters: () => void;
}

const defaultGuests: GuestCount = {
  adults: 2,
  children: 0,
  infants: 0,
};

const getInitialFilters = (): SearchFilters => {
  const today = new Date();
  const checkIn = addDays(today, 7);
  const checkOut = addDays(today, 8);

  return {
    hotelId: null,
    checkInDate: formatDate(checkIn),
    checkOutDate: formatDate(checkOut),
    guests: defaultGuests,
    experiences: [],
    priceRange: { min: null, max: null },
    roomTypes: [],
    hasPrivateOnsen: null,
    viewTypes: [],
  };
};

const SearchContext = createContext<SearchContextType | null>(null);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<SearchFilters>(getInitialFilters);

  const setHotelId = (hotelId: string | null) => {
    setFilters((prev) => ({ ...prev, hotelId }));
  };

  const setCheckInDate = (date: string | null) => {
    setFilters((prev) => {
      // チェックイン日が変更された場合、チェックアウト日も調整
      if (date && prev.checkOutDate && date >= prev.checkOutDate) {
        const nextDay = addDays(new Date(date), 1);
        return { ...prev, checkInDate: date, checkOutDate: formatDate(nextDay) };
      }
      return { ...prev, checkInDate: date };
    });
  };

  const setCheckOutDate = (date: string | null) => {
    setFilters((prev) => ({ ...prev, checkOutDate: date }));
  };

  const setGuests = (guests: GuestCount) => {
    setFilters((prev) => ({ ...prev, guests }));
  };

  const toggleExperience = (experience: ExperienceType) => {
    setFilters((prev) => ({
      ...prev,
      experiences: prev.experiences.includes(experience)
        ? prev.experiences.filter((e) => e !== experience)
        : [...prev.experiences, experience],
    }));
  };

  const setPriceRange = (min: number | null, max: number | null) => {
    setFilters((prev) => ({ ...prev, priceRange: { min, max } }));
  };

  const toggleRoomType = (roomType: RoomType) => {
    setFilters((prev) => ({
      ...prev,
      roomTypes: prev.roomTypes.includes(roomType)
        ? prev.roomTypes.filter((r) => r !== roomType)
        : [...prev.roomTypes, roomType],
    }));
  };

  const setHasPrivateOnsen = (value: boolean | null) => {
    setFilters((prev) => ({ ...prev, hasPrivateOnsen: value }));
  };

  const toggleViewType = (viewType: ViewType) => {
    setFilters((prev) => ({
      ...prev,
      viewTypes: prev.viewTypes.includes(viewType)
        ? prev.viewTypes.filter((v) => v !== viewType)
        : [...prev.viewTypes, viewType],
    }));
  };

  const resetFilters = () => {
    setFilters(getInitialFilters());
  };

  return (
    <SearchContext.Provider
      value={{
        filters,
        setHotelId,
        setCheckInDate,
        setCheckOutDate,
        setGuests,
        toggleExperience,
        setPriceRange,
        toggleRoomType,
        setHasPrivateOnsen,
        toggleViewType,
        resetFilters,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
}
