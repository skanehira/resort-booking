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
export type BedType = "single" | "semi-double" | "double" | "twin" | "king";

export interface RoomImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface Amenity {
  id: string;
  name: string;
  nameEn: string;
  icon?: string;
}

export interface Room {
  id: string;
  hotelId: string;
  name: string;
  nameEn: string;
  type: RoomType;
  bedType: BedType;
  size: number;
  capacity: number;
  pricePerNight: number;
  description: string;
  descriptionEn: string;
  amenities: Amenity[];
  images: RoomImage[];
  features: string[];
  hasPrivateOnsen: boolean;
  viewType: ViewType;
  isNonSmoking: boolean;
  allowsPets: boolean;
}

export type ViewType = "ocean" | "mountain" | "garden" | "forest" | "river" | "fuji";

// =====================================
// Search Filters (New)
// =====================================
export type MealFilterType = "breakfast-dinner" | "breakfast-only" | "no-meal";
export type AmenityType = "private-onsen" | "non-smoking" | "barrier-free";
export type FacilityType = "onsen" | "spa" | "private-dining";

// =====================================
// Plan
// =====================================
export type MealType = "breakfast" | "dinner" | "both" | "none";
export type PlanType = "official-exclusive" | "official-benefits" | "standard";

export interface Benefit {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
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
  descriptionEn: string;
  mealType: MealType;
  planType: PlanType;
  checkInTime: string;
  checkOutTime: string;
  basePrice: number;
  isOfficialExclusive: boolean;
  benefits: Benefit[];
  availability: Availability[];
  images: RoomImage[];
  cancellationPolicy: string;
  cancellationPolicyEn: string;
}

// =====================================
// Activity
// =====================================
export type ActivityCategory = "experience" | "tour";

export interface Activity {
  id: string;
  hotelId: string | null; // 対象施設（nullなら全施設共通）
  name: string;
  nameEn: string;
  category: ActivityCategory;
  description: string;
  descriptionEn: string;
  duration: number; // 所要時間（分）
  price: number; // 1人あたり料金
  maxParticipants: number; // 最大参加人数
  imageUrl: string;
  availableTimes: string[]; // 利用可能時間帯 ["09:00", "14:00"]
}

export interface ActivityReservation {
  activity: Activity;
  date: string; // 実施日（YYYY-MM-DD）
  time: string; // 開始時間（HH:MM）
  participants: number; // 参加人数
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
  activities: ActivityReservation[];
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
export interface SearchFilters {
  hotelId: string | null;
  checkInDate: string | null;
  checkOutDate: string | null;
  guests: GuestCount;
  priceRange: {
    min: number | null;
    max: number | null;
  };
  roomTypes: RoomType[];
  bedTypes: BedType[];
  viewTypes: ViewType[];
  mealTypes: MealFilterType[];
  amenities: AmenityType[];
  facilities: FacilityType[];
  isNonSmoking: boolean | null;
  allowsPets: boolean | null;
  minSize: number | null;
}

// クイックフィルターの型
export type QuickFilterCategory = "meal" | "amenity" | "view" | "facility";

export interface QuickFilterOption {
  key: string;
  category: QuickFilterCategory;
  labelKey: string;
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
