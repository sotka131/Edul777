'use client';

import { useTranslations } from '@/src/lib/translations';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

const mockMessages = [
  {
    id: 1,
    seller: 'Premium Auto Dealership',
    car: '2021 BMW X5',
    lastMessage: 'Yes, the car is still available. Can you come see it?',
    timestamp: '2 hours ago',
    unread: true,
    avatar: '🏢',
  },
  {
    id: 2,
    seller: 'John Smith',
    car: '2020 Honda Civic',
    lastMessage: 'Thanks for your interest!',
    timestamp: '1 day ago',
    unread: false,
    avatar: '👤',
  },
  {
    id: 3,
    seller: 'Auto Expert LLC',
    car: '2022 Toyota Camry',
    lastMessage: 'The car has full service history. Would you like to schedule an inspection?',
    timestamp: '3 days ago',
    unread: false,
    avatar: '🏢',
  },
];

export default function MessagesPage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold mb-8">Messages</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Messages List */}
            <div className="lg:col-span-1 card">
              <div className="p-4 border-b">
                <input
                  type="text"
                  placeholder="Search messages..."
                  className="input text-sm"
                />
              </div>

              <div className="divide-y max-h-96 overflow-y-auto">
                {mockMessages.map((msg) => (
                  <button
                    key={msg.id}
                    className="w-full p-4 text-left hover:bg-gray-50 transition border-l-4 border-transparent hover:border-blue-500"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{msg.avatar}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <p className="font-medium truncate">{msg.seller}</p>
                          <span className="text-xs text-gray-500 flex-shrink-0">
                            {msg.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{msg.car}</p>
                        <p className="text-sm text-gray-500 truncate">
                          {msg.lastMessage}
                        </p>
                        {msg.unread && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-2 card flex flex-col">
              <div className="p-6 border-b">
                <h2 className="text-2xl font-bold">Premium Auto Dealership</h2>
                <p className="text-gray-600">2021 BMW X5</p>
              </div>

              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                <div className="flex justify-start">
                  <div className="bg-gray-100 p-4 rounded-lg max-w-xs">
                    <p className="text-sm">Hi! Is this car still available?</p>
                    <p className="text-xs text-gray-500 mt-1">10:30 AM</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white p-4 rounded-lg max-w-xs">
                    <p className="text-sm">Yes, the car is still available. Can you come see it?</p>
                    <p className="text-xs opacity-75 mt-1">11:45 AM</p>
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-gray-100 p-4 rounded-lg max-w-xs">
                    <p className="text-sm">Great! I'm interested in scheduling an inspection</p>
                    <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t">
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="input flex-1"
                  />
                  <button className="btn btn-primary">Send</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
