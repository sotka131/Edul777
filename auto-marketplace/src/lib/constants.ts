// Car brands and models
export const CAR_BRANDS = [
  'BMW',
  'Mercedes-Benz',
  'Audi',
  'Tesla',
  'Toyota',
  'Honda',
  'Mazda',
  'Nissan',
  'Ford',
  'Chevrolet',
  'Dodge',
  'Cadillac',
  'Lexus',
  'Porsche',
  'Ferrari',
  'Lamborghini',
  'Jaguar',
  'Land Rover',
  'Volvo',
  'Subaru',
];

export const FUEL_TYPES = ['Gasoline', 'Diesel', 'Electric', 'Hybrid', 'LPG'];

export const TRANSMISSIONS = ['Manual', 'Automatic', 'CVT'];

export const DRIVETRAINS = [
  'Front-Wheel Drive',
  'Rear-Wheel Drive',
  'All-Wheel Drive',
];

export const BODY_TYPES = [
  'Sedan',
  'SUV',
  'Coupe',
  'Hatchback',
  'Truck',
  'Van',
  'Wagon',
  'Convertible',
];

export const CONDITIONS = ['Excellent', 'Good', 'Fair', 'Poor'];

export const CAR_CATEGORIES = [
  { id: 'suv', name: 'SUVs', icon: '🚙', count: 2540 },
  { id: 'sedan', name: 'Sedans', icon: '🚗', count: 3120 },
  { id: 'electric', name: 'Electric', icon: '⚡', count: 890 },
  { id: 'luxury', name: 'Luxury', icon: '👑', count: 456 },
  { id: 'family', name: 'Family', icon: '👨‍👩‍👧‍👦', count: 1850 },
];

// Price ranges for filtering
export const PRICE_RANGES = [
  { label: 'Under $10,000', min: 0, max: 10000 },
  { label: '$10,000 - $25,000', min: 10000, max: 25000 },
  { label: '$25,000 - $50,000', min: 25000, max: 50000 },
  { label: '$50,000 - $100,000', min: 50000, max: 100000 },
  { label: 'Over $100,000', min: 100000, max: Infinity },
];

// Year ranges
export const YEAR_RANGES = [
  { label: '2024', value: 2024 },
  { label: '2023', value: 2023 },
  { label: '2022', value: 2022 },
  { label: '2021', value: 2021 },
  { label: '2020', value: 2020 },
  { label: '2019 and earlier', value: 2019 },
];

// Mileage ranges
export const MILEAGE_RANGES = [
  { label: 'Under 10,000 miles', min: 0, max: 10000 },
  { label: '10,000 - 50,000 miles', min: 10000, max: 50000 },
  { label: '50,000 - 100,000 miles', min: 50000, max: 100000 },
  { label: '100,000+ miles', min: 100000, max: Infinity },
];

// Sort options
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'priceLowToHigh', label: 'Price: Low to High' },
  { value: 'priceHighToLow', label: 'Price: High to Low' },
  { value: 'mileage', label: 'Mileage: Low to High' },
  { value: 'year', label: 'Year: Newest First' },
];

// Common US cities (for location filtering)
export const MAJOR_CITIES = [
  'New York, NY',
  'Los Angeles, CA',
  'Chicago, IL',
  'Houston, TX',
  'Phoenix, AZ',
  'Philadelphia, PA',
  'San Antonio, TX',
  'San Diego, CA',
  'Dallas, TX',
  'San Francisco, CA',
  'Boston, MA',
  'Miami, FL',
  'Seattle, WA',
  'Denver, CO',
  'Austin, TX',
];

// Seller types
export const SELLER_TYPES = [
  { value: 'private', label: 'Private Seller' },
  { value: 'dealer', label: 'Dealer' },
  { value: 'corporate', label: 'Corporate' },
];

// Form validation rules
export const VALIDATION_RULES = {
  minPrice: 100,
  maxPrice: 5000000,
  minMileage: 0,
  maxMileage: 500000,
  minYear: 1900,
  maxYear: new Date().getFullYear() + 1,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phoneRegex: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
  passwordMinLength: 8,
};

// API endpoints
export const API_ENDPOINTS = {
  CARS: '/api/cars',
  LISTINGS: '/api/listings',
  MESSAGES: '/api/messages',
  USERS: '/api/users',
  SEARCH: '/api/search',
};

// Error messages
export const ERROR_MESSAGES = {
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_PRICE: 'Price must be between $100 and $5,000,000',
  INVALID_MILEAGE: 'Mileage must be between 0 and 500,000 miles',
  INVALID_YEAR: 'Please select a valid year',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  TERMS_NOT_ACCEPTED: 'You must accept the terms and conditions',
  FIELD_REQUIRED: 'This field is required',
  FILE_TOO_LARGE: 'File size must be less than 10MB',
  INVALID_FILE_TYPE: 'Invalid file type. Please upload an image.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  LISTING_PUBLISHED: 'Your listing has been published successfully!',
  MESSAGE_SENT: 'Message sent successfully!',
  PROFILE_UPDATED: 'Your profile has been updated!',
  LISTING_SAVED: 'Listing added to favorites!',
  LISTING_REMOVED: 'Listing removed from favorites!',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  DEFAULT_PAGE: 1,
};

// Animation delays
export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
};
