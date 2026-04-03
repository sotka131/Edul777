// Formatting utilities

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);
};

export const formatMileage = (mileage: number): string => {
  return new Intl.NumberFormat('en-US').format(mileage) + ' miles';
};

export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatRelativeTime = (date: string | Date): string => {
  const now = new Date();
  const past = new Date(date);
  const seconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;

  return formatDate(date);
};

// Validation utilities

export const validateEmail = (email: string): boolean => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const regex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return regex.test(phone);
};

export const validatePrice = (price: number): boolean => {
  return price > 0 && price < 1000000;
};

export const validateMileage = (mileage: number): boolean => {
  return mileage >= 0 && mileage < 500000;
};

// Search and filter utilities

export const searchCars = (
  cars: any[],
  query: string,
  minPrice: number = 0,
  maxPrice: number = Infinity
): any[] => {
  const lowerQuery = query.toLowerCase();

  return cars.filter((car) => {
    const matchesQuery =
      car.brand.toLowerCase().includes(lowerQuery) ||
      car.model.toLowerCase().includes(lowerQuery) ||
      car.location.toLowerCase().includes(lowerQuery);

    const matchesPrice = car.price >= minPrice && car.price <= maxPrice;

    return matchesQuery && matchesPrice;
  });
};

export const sortCars = (cars: any[], sortBy: string): any[] => {
  const sorted = [...cars];

  switch (sortBy) {
    case 'newest':
      return sorted.sort((a, b) => b.year - a.year);
    case 'priceLowToHigh':
      return sorted.sort((a, b) => a.price - b.price);
    case 'priceHighToLow':
      return sorted.sort((a, b) => b.price - a.price);
    case 'mileage':
      return sorted.sort((a, b) => a.mileage - b.mileage);
    case 'year':
      return sorted.sort((a, b) => b.year - a.year);
    default:
      return sorted;
  }
};

// Calculation utilities

export const calculateMonthlyPayment = (
  price: number,
  interestRate: number = 6.5,
  months: number = 60
): number => {
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment =
    (price * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);
  return Math.round(monthlyPayment);
};

export const estimateCarValue = (
  basePrice: number,
  year: number,
  mileage: number
): number => {
  const currentYear = new Date().getFullYear();
  const age = currentYear - year;
  const depreciation = age * 0.15; // 15% per year
  const mileageDepreciation = (mileage / 150000) * 0.2; // 20% for 150k miles

  const totalDepreciation = Math.min(depreciation + mileageDepreciation, 0.7);
  return Math.round(basePrice * (1 - totalDepreciation));
};

// Storage utilities

export const getFromLocalStorage = (key: string): any => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error reading from localStorage: ${key}`, error);
    return null;
  }
};

export const saveToLocalStorage = (key: string, value: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving to localStorage: ${key}`, error);
  }
};

export const removeFromLocalStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Error removing from localStorage: ${key}`, error);
  }
};

// Array utilities

export const removeDuplicates = (arr: any[], key: string): any[] => {
  return Array.from(new Map(arr.map((item) => [item[key], item])).values());
};

export const groupBy = (arr: any[], key: string): Record<string, any[]> => {
  return arr.reduce(
    (result, item) => {
      const group = item[key];
      if (!result[group]) {
        result[group] = [];
      }
      result[group].push(item);
      return result;
    },
    {} as Record<string, any[]>
  );
};
