import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type {
  SearchFilters,
  GuestCount,
  RoomType,
  BedType,
  ViewType,
  MealFilterType,
  AmenityType,
  FacilityType,
} from "../types";
import { addDays, formatDate } from "../utils/date";

interface SearchContextType {
  filters: SearchFilters;
  setHotelId: (hotelId: string | null) => void;
  setCheckInDate: (date: string | null) => void;
  setCheckOutDate: (date: string | null) => void;
  setGuests: (guests: GuestCount) => void;
  setPriceRange: (min: number | null, max: number | null) => void;
  toggleRoomType: (roomType: RoomType) => void;
  toggleBedType: (bedType: BedType) => void;
  toggleViewType: (viewType: ViewType) => void;
  toggleMealType: (mealType: MealFilterType) => void;
  toggleAmenity: (amenity: AmenityType) => void;
  toggleFacility: (facility: FacilityType) => void;
  setIsNonSmoking: (value: boolean | null) => void;
  setAllowsPets: (value: boolean | null) => void;
  setMinSize: (value: number | null) => void;
  resetFilters: () => void;
}

const defaultGuests: GuestCount = {
  adults: 2,
  children: 0,
  infants: 0,
};

const getInitialFilters = (): SearchFilters => {
  return {
    hotelId: null,
    checkInDate: null,
    checkOutDate: null,
    guests: defaultGuests,
    priceRange: { min: null, max: null },
    roomTypes: [],
    bedTypes: [],
    viewTypes: [],
    mealTypes: [],
    amenities: [],
    facilities: [],
    isNonSmoking: null,
    allowsPets: null,
    minSize: null,
  };
};

const SearchContext = createContext<SearchContextType | null>(null);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<SearchFilters>(getInitialFilters);

  const setHotelId = useCallback((hotelId: string | null) => {
    setFilters((prev) => ({ ...prev, hotelId }));
  }, []);

  const setCheckInDate = useCallback((date: string | null) => {
    setFilters((prev) => {
      // チェックイン日が変更された場合、チェックアウト日も調整
      if (date && prev.checkOutDate && date >= prev.checkOutDate) {
        const nextDay = addDays(new Date(date), 1);
        return { ...prev, checkInDate: date, checkOutDate: formatDate(nextDay) };
      }
      return { ...prev, checkInDate: date };
    });
  }, []);

  const setCheckOutDate = useCallback((date: string | null) => {
    setFilters((prev) => ({ ...prev, checkOutDate: date }));
  }, []);

  const setGuests = useCallback((guests: GuestCount) => {
    setFilters((prev) => ({ ...prev, guests }));
  }, []);

  const setPriceRange = useCallback((min: number | null, max: number | null) => {
    setFilters((prev) => ({ ...prev, priceRange: { min, max } }));
  }, []);

  const toggleRoomType = useCallback((roomType: RoomType) => {
    setFilters((prev) => ({
      ...prev,
      roomTypes: prev.roomTypes.includes(roomType)
        ? prev.roomTypes.filter((r) => r !== roomType)
        : [...prev.roomTypes, roomType],
    }));
  }, []);

  const toggleBedType = useCallback((bedType: BedType) => {
    setFilters((prev) => ({
      ...prev,
      bedTypes: prev.bedTypes.includes(bedType)
        ? prev.bedTypes.filter((b) => b !== bedType)
        : [...prev.bedTypes, bedType],
    }));
  }, []);

  const toggleViewType = useCallback((viewType: ViewType) => {
    setFilters((prev) => ({
      ...prev,
      viewTypes: prev.viewTypes.includes(viewType)
        ? prev.viewTypes.filter((v) => v !== viewType)
        : [...prev.viewTypes, viewType],
    }));
  }, []);

  const toggleMealType = useCallback((mealType: MealFilterType) => {
    setFilters((prev) => ({
      ...prev,
      mealTypes: prev.mealTypes.includes(mealType)
        ? prev.mealTypes.filter((m) => m !== mealType)
        : [...prev.mealTypes, mealType],
    }));
  }, []);

  const toggleAmenity = useCallback((amenity: AmenityType) => {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  }, []);

  const toggleFacility = useCallback((facility: FacilityType) => {
    setFilters((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter((f) => f !== facility)
        : [...prev.facilities, facility],
    }));
  }, []);

  const setIsNonSmoking = useCallback((value: boolean | null) => {
    setFilters((prev) => ({ ...prev, isNonSmoking: value }));
  }, []);

  const setAllowsPets = useCallback((value: boolean | null) => {
    setFilters((prev) => ({ ...prev, allowsPets: value }));
  }, []);

  const setMinSize = useCallback((value: number | null) => {
    setFilters((prev) => ({ ...prev, minSize: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(getInitialFilters());
  }, []);

  return (
    <SearchContext.Provider
      value={{
        filters,
        setHotelId,
        setCheckInDate,
        setCheckOutDate,
        setGuests,
        setPriceRange,
        toggleRoomType,
        toggleBedType,
        toggleViewType,
        toggleMealType,
        toggleAmenity,
        toggleFacility,
        setIsNonSmoking,
        setAllowsPets,
        setMinSize,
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
