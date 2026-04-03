import { NextRequest, NextResponse } from 'next/server';

// Mock cars database
const mockCars = [
  {
    id: 1,
    brand: 'BMW',
    model: 'X5',
    year: 2021,
    price: 58500,
    mileage: 24000,
    fuel: 'Diesel',
    transmission: 'Automatic',
    location: 'Los Angeles, CA',
    verified: true,
    seller: {
      id: 'seller-1',
      name: 'Premium Auto Dealership',
      verified: true,
      rating: 4.8,
      reviews: 342,
    }
  },
  {
    id: 2,
    brand: 'Mercedes-Benz',
    model: 'E-Class',
    year: 2020,
    price: 45600,
    mileage: 32000,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    location: 'New York, NY',
    verified: true,
    seller: {
      id: 'seller-2',
      name: 'Elite Motors',
      verified: true,
      rating: 4.9,
      reviews: 287,
    }
  },
  {
    id: 3,
    brand: 'Tesla',
    model: 'Model Y',
    year: 2023,
    price: 62000,
    mileage: 8500,
    fuel: 'Electric',
    transmission: 'Automatic',
    location: 'San Francisco, CA',
    verified: true,
    seller: {
      id: 'seller-3',
      name: 'EV Specialists',
      verified: true,
      rating: 5.0,
      reviews: 156,
    }
  },
  {
    id: 4,
    brand: 'Toyota',
    model: 'Camry',
    year: 2022,
    price: 28900,
    mileage: 16000,
    fuel: 'Hybrid',
    transmission: 'Automatic',
    location: 'Chicago, IL',
    verified: false,
    seller: {
      id: 'seller-4',
      name: 'John Smith',
      verified: false,
      rating: 4.5,
      reviews: 12,
    }
  },
  {
    id: 5,
    brand: 'Audi',
    model: 'A4',
    year: 2021,
    price: 35400,
    mileage: 28000,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    location: 'Boston, MA',
    verified: true,
    seller: {
      id: 'seller-5',
      name: 'Luxury Cars Inc',
      verified: true,
      rating: 4.7,
      reviews: 89,
    }
  },
  {
    id: 6,
    brand: 'Honda',
    model: 'Civic',
    year: 2020,
    price: 22500,
    mileage: 45000,
    fuel: 'Gasoline',
    transmission: 'Manual',
    location: 'Houston, TX',
    verified: false,
    seller: {
      id: 'seller-6',
      name: 'Mike Johnson',
      verified: false,
      rating: 4.3,
      reviews: 8,
    }
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get('id');

  if (id) {
    const car = mockCars.find((c) => c.id === parseInt(id));
    if (car) {
      return NextResponse.json(car);
    }
    return NextResponse.json({ error: 'Car not found' }, { status: 404 });
  }

  return NextResponse.json(mockCars);
}
