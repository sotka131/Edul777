import { NextRequest, NextResponse } from 'next/server';

const mockMessages = [
  {
    id: 1,
    senderId: 'seller-1',
    senderName: 'Premium Auto Dealership',
    carId: 1,
    carTitle: '2021 BMW X5',
    lastMessage: 'Yes, the car is still available. Can you come see it?',
    timestamp: '2024-03-25T14:30:00Z',
    unread: true,
    avatar: '🏢',
  },
  {
    id: 2,
    senderId: 'seller-4',
    senderName: 'John Smith',
    carId: 4,
    carTitle: '2022 Toyota Camry',
    lastMessage: 'Thanks for your interest!',
    timestamp: '2024-03-24T10:15:00Z',
    unread: false,
    avatar: '👤',
  },
  {
    id: 3,
    senderId: 'seller-3',
    senderName: 'EV Specialists',
    carId: 3,
    carTitle: '2023 Tesla Model Y',
    lastMessage: 'The car has full service history. Would you like to schedule an inspection?',
    timestamp: '2024-03-22T09:45:00Z',
    unread: false,
    avatar: '🏢',
  },
];

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const senderId = searchParams.get('senderId');

  let filtered = mockMessages;

  if (senderId) {
    filtered = filtered.filter((m) => m.senderId === senderId);
  }

  return NextResponse.json({
    messages: filtered,
    unreadCount: filtered.filter((m) => m.unread).length,
    total: filtered.length,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const newMessage = {
    id: Math.random(),
    senderId: body.senderId,
    senderName: body.senderName,
    carId: body.carId,
    carTitle: body.carTitle,
    lastMessage: body.message,
    timestamp: new Date().toISOString(),
    unread: false,
    avatar: body.avatar || '👤',
  };

  return NextResponse.json(newMessage, { status: 201 });
}
