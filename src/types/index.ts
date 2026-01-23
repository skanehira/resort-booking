// =====================================
// Hotel
// =====================================
export interface Hotel {
  id: string;
  name: string;
  nameEn: string;
  area: string;
  description: string;
  imageUrl: string;
  features: string[];
}

// =====================================
// Room
// =====================================
export type RoomType = "japanese" | "western" | "japanese-western" | "suite" | "villa";

export interface RoomImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface Amenity {
  id: string;
  name: string;
  icon?: string;
}

export interface Room {
  id: string;
  hotelId: string;
  name: string;
  nameEn: string;
  type: RoomType;
  size: number;
  capacity: number;
  pricePerNight: number;
  description: string;
  amenities: Amenity[];
  images: RoomImage[];
  features: string[];
  hasPrivateOnsen: boolean;
  viewType: ViewType;
}

export type ViewType = "ocean" | "mountain" | "garden" | "forest" | "river";

// =====================================
// Plan
// =====================================
export type MealType = "breakfast" | "dinner" | "both" | "none";

export interface Benefit {
  id: string;
  title: string;
  description: string;
  isOfficialExclusive: boolean;
}

export interface Availability {
  date: string;
  isAvailable: boolean;
  remainingRooms: number;
  price: number;
}

export interface Plan {
  id: string;
  roomId: string;
  name: string;
  nameEn: string;
  description: string;
  mealType: MealType;
  checkInTime: string;
  checkOutTime: string;
  basePrice: number;
  isOfficialExclusive: boolean;
  benefits: Benefit[];
  availability: Availability[];
  images: RoomImage[];
  cancellationPolicy: string;
}

// =====================================
// Booking
// =====================================
export interface ContactInfo {
  lastName: string;
  firstName: string;
  lastNameKana: string;
  firstNameKana: string;
  email: string;
  phone: string;
  postalCode?: string;
  address?: string;
  requests?: string;
}

export interface PaymentInfo {
  method: "credit" | "onsite";
  cardNumber?: string;
  cardExpiry?: string;
  cardCvc?: string;
  cardHolderName?: string;
}

export interface GuestCount {
  adults: number;
  children: number;
  infants: number;
}

export interface BookingState {
  hotel: Hotel | null;
  room: Room | null;
  plan: Plan | null;
  checkInDate: string | null;
  checkOutDate: string | null;
  guests: GuestCount;
  contact: ContactInfo | null;
  payment: PaymentInfo | null;
  couponCode: string | null;
  totalPrice: number;
}

export interface BookingConfirmation {
  bookingId: string;
  bookingDate: string;
  hotel: Hotel;
  room: Room;
  plan: Plan;
  checkInDate: string;
  checkOutDate: string;
  guests: GuestCount;
  contact: ContactInfo;
  totalPrice: number;
}

// =====================================
// Search
// =====================================
export type ExperienceType = "cuisine" | "view" | "onsen" | "activity" | "relaxation";

export interface SearchFilters {
  hotelId: string | null;
  checkInDate: string | null;
  checkOutDate: string | null;
  guests: GuestCount;
  experiences: ExperienceType[];
  priceRange: {
    min: number | null;
    max: number | null;
  };
  roomTypes: RoomType[];
  hasPrivateOnsen: boolean | null;
  viewTypes: ViewType[];
}

export interface SearchResult {
  room: Room;
  plans: Plan[];
  lowestPrice: number;
}

// =====================================
// Legacy types (backward compatibility)
// =====================================
export interface Reservation {
  id: string;
  guestName: string;
  checkInDate: string;
  checkOutDate: string;
  roomType: string;
  numberOfGuests: number;
  createdAt: string;
  updatedAt: string;
}
