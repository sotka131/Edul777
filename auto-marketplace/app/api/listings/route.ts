import { NextRequest, NextResponse } from 'next/server';

const mockListings = [
  {
    id: 1,
    carId: 1,
    status: 'active',
    views: 342,
    saves: 45,
    messages: 12,
    leads: 3,
    createdAt: '2024-03-10',
    publishedAt: '2024-03-10',
  },
  {
    id: 2,
    carId: 2,
    status: 'active',
    views: 128,
    saves: 18,
    messages: 3,
    leads: 1,
    createdAt: '2024-03-05',
    publishedAt: '2024-03-05',
  },
  {
    id: 3,
    carId: 3,
    status: 'sold',
    views: 521,
    saves: 87,
    messages: 28,
    leads: 5,
    createdAt: '2024-02-28',
    publishedAt: '2024-02-28',
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const sellerId = searchParams.get('sellerId');
  const status = searchParams.get('status');

  let filtered = mockListings;

  if (status) {
    filtered = filtered.filter((l) => l.status === status);
  }

  if (sellerId) {
    filtered = filtered.filter((l) => l.id === parseInt(sellerId));
  }

  return NextResponse.json({
    listings: filtered,
    total: filtered.length,
    stats: {
      totalViews: filtered.reduce((sum, l) => sum + l.views, 0),
      totalSaves: filtered.reduce((sum, l) => sum + l.saves, 0),
      totalMessages: filtered.reduce((sum, l) => sum + l.messages, 0),
      activeListing: filtered.filter((l) => l.status === 'active').length,
      soldListings: filtered.filter((l) => l.status === 'sold').length,
    },
  });
}
