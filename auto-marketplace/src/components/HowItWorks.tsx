'use client';

export default function HowItWorks() {
  const buyerSteps = [
    {
      number: 1,
      title: 'Browse Cars',
      description: 'Search through thousands of verified listings'
    },
    {
      number: 2,
      title: 'Compare',
      description: 'Review detailed specs, history, and inspection reports'
    },
    {
      number: 3,
      title: 'Contact Seller',
      description: 'Message or call the seller directly through our platform'
    },
    {
      number: 4,
      title: 'Complete Purchase',
      description: 'Secure payment handling and smooth transaction'
    },
  ];

  const sellerSteps = [
    {
      number: 1,
      title: 'List Your Car',
      description: 'Add details and photos in just 5 minutes'
    },
    {
      number: 2,
      title: 'Get Verified',
      description: 'Complete seller verification process'
    },
    {
      number: 3,
      title: 'Receive Inquiries',
      description: 'Get messages from interested buyers'
    },
    {
      number: 4,
      title: 'Close the Deal',
      description: 'Negotiate and finalize the sale securely'
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">How It Works</h2>

        {/* Buyer Flow */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold mb-12 text-center">For Buyers</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {buyerSteps.map((step) => (
              <div key={step.number} className="card p-6 text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.number}
                </div>
                <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Seller Flow */}
        <div>
          <h3 className="text-2xl font-bold mb-12 text-center">For Sellers</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sellerSteps.map((step) => (
              <div key={step.number} className="card p-6 text-center">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.number}
                </div>
                <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
