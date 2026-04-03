// Car types
export interface Seller {
  id: string;
  name: string;
  verified: boolean;
  rating: number;
  reviews: number;
  phone?: string;
  email?: string;
  responseTime?: string;
}

export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Manual' | 'Automatic' | 'CVT';
  drivetrain: 'Front-Wheel Drive' | 'Rear-Wheel Drive' | 'All-Wheel Drive';
  bodyType: 'Sedan' | 'SUV' | 'Coupe' | 'Hatchback' | 'Truck' | 'Van';
  location: string;
  verified: boolean;
  seller: Seller;
  features?: string[];
  condition?: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  history?: {
    previousOwners: number;
    serviceHistory: string;
    title: string;
    accidents: string;
  };
  image?: string;
}

export interface Listing {
  id: number;
  carId: number;
  status: 'active' | 'paused' | 'sold';
  views: number;
  saves: number;
  messages: number;
  leads: number;
  createdAt: string;
  publishedAt: string;
}

export interface ListingStats {
  totalViews: number;
  totalSaves: number;
  totalMessages: number;
  activeListing: number;
  soldListings: number;
}

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  verified: boolean;
  rating?: number;
  reviews?: number;
  createdAt: string;
  role: 'buyer' | 'seller' | 'admin';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: 'buyer' | 'seller';
}

// Message types
export interface Message {
  id: number;
  senderId: string;
  senderName: string;
  carId: number;
  carTitle: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

// Inquiry types
export interface Inquiry {
  id: string;
  buyerName: string;
  buyerEmail: string;
  carId: number;
  carTitle: string;
  message: string;
  interestedPrice?: number;
  createdAt: string;
  status: 'open' | 'responded' | 'closed';
}

// Search filters
export interface SearchFilters {
  brand?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  minMileage?: number;
  maxMileage?: number;
  fuelType?: string[];
  transmission?: string[];
  drivetrain?: string[];
  bodyType?: string[];
  location?: string;
  verified?: boolean;
}

export interface SearchResult {
  cars: Car[];
  total: number;
  page: number;
  pageSize: number;
}

// Form types
export interface CarListingForm {
  brand: string;
  model: string;
  year: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  drivetrain: string;
  bodyType: string;
  askingPrice: number;
  description: string;
  phoneNumber: string;
  email: string;
  sellerType: 'private' | 'dealer';
  features?: string[];
  condition?: string;
  images?: File[];
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  error?: string;
  message?: string;
  status: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Notification types
export interface Notification {
  id: string;
  type: 'message' | 'inquiry' | 'listing' | 'system';
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

// Review types
export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  sellerID: string;
  rating: number;
  comment: string;
  createdAt: string;
}

// Analytics types
export interface ListingAnalytics {
  listingId: number;
  views: number;
  saves: number;
  messages: number;
  leads: number;
  conversionRate: number;
  lastUpdated: string;
}

export interface UserActivity {
  userId: string;
  viewedCars: number[];
  savedCars: number[];
  messagesCount: number;
  inquiriesMade: number;
  lastActive: string;
}
