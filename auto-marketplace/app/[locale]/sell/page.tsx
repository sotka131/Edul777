'use client';

import { useTranslations } from '@/src/lib/translations';
import { useState } from 'react';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

const steps = [
  'basicDetails',
  'condition',
  'pricing',
  'photos',
  'sellerInfo',
  'review',
];

export default function SellPage() {
  const t = useTranslations('form');
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    mileage: '',
    fuelType: 'Gasoline',
    transmission: 'Automatic',
    driveTrain: 'Front-Wheel Drive',
    bodyType: 'Sedan',
    askingPrice: '',
    description: '',
    phoneNumber: '',
    email: '',
    sellerType: 'private',
  });

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    alert('Listing published! Your car is now on AutoMarket.');
    setCurrentStep(0);
    setFormData({
      brand: '',
      model: '',
      year: new Date().getFullYear(),
      mileage: '',
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      driveTrain: 'Front-Wheel Drive',
      bodyType: 'Sedan',
      askingPrice: '',
      description: '',
      phoneNumber: '',
      email: '',
      sellerType: 'private',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold mb-2">{t('basicDetails')}</h1>
          <p className="text-gray-600 mb-8">
            Sell your car in minutes. Complete this form to get started.
          </p>

          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex-1 h-2 rounded-full mx-1 ${
                    index <= currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600 text-center">
              Step {currentStep + 1} of {steps.length}
            </p>
          </div>

          {/* Form Content */}
          <div className="card p-8 mb-8">
            {currentStep === 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">{t('brandModel')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="brand"
                    placeholder="BMW"
                    value={formData.brand}
                    onChange={handleInputChange}
                    className="input"
                  />
                  <input
                    type="text"
                    name="model"
                    placeholder="X5"
                    value={formData.model}
                    onChange={handleInputChange}
                    className="input"
                  />
                </div>

                <h2 className="text-2xl font-bold mt-8">{t('yearMileage')}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    className="input"
                  />
                  <input
                    type="number"
                    name="mileage"
                    placeholder="24000"
                    value={formData.mileage}
                    onChange={handleInputChange}
                    className="input"
                  />
                </div>

                <h2 className="text-2xl font-bold mt-8">Other Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    name="fuelType"
                    value={formData.fuelType}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option>Gasoline</option>
                    <option>Diesel</option>
                    <option>Electric</option>
                    <option>Hybrid</option>
                  </select>
                  <select
                    name="transmission"
                    value={formData.transmission}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option>Automatic</option>
                    <option>Manual</option>
                    <option>CVT</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    name="driveTrain"
                    value={formData.driveTrain}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option>Front-Wheel Drive</option>
                    <option>Rear-Wheel Drive</option>
                    <option>All-Wheel Drive</option>
                  </select>
                  <select
                    name="bodyType"
                    value={formData.bodyType}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option>Sedan</option>
                    <option>SUV</option>
                    <option>Coupe</option>
                    <option>Hatchback</option>
                  </select>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Vehicle Condition</h2>
                <div>
                  <p className="mb-4 font-medium">Overall Condition</p>
                  <div className="space-y-2">
                    {['Excellent', 'Good', 'Fair', 'Poor'].map((condition) => (
                      <label key={condition} className="flex items-center gap-2">
                        <input type="radio" name="condition" />
                        <span>{condition}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-medium mb-3">Features Present</p>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      'Leather Seats',
                      'Sunroof',
                      'Navigation',
                      'Heated Seats',
                      'Bluetooth',
                      'Parking Sensors',
                    ].map((feature) => (
                      <label key={feature} className="flex items-center gap-2">
                        <input type="checkbox" />
                        <span>{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">{t('pricing')}</h2>
                <div>
                  <label className="block font-medium mb-2">
                    {t('askingPrice')}
                  </label>
                  <input
                    type="number"
                    name="askingPrice"
                    placeholder="58500"
                    value={formData.askingPrice}
                    onChange={handleInputChange}
                    className="input text-lg"
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">Market Price Range</p>
                  <p className="text-2xl font-bold text-blue-600">
                    $55,000 - $62,000
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Based on similar listings in your area
                  </p>
                </div>

                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span>Accept Offers</span>
                </label>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Upload Photos</h2>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <p className="text-gray-600 mb-4">📷 Drag and drop photos here</p>
                  <p className="text-sm text-gray-500 mb-4">
                    or click to browse
                  </p>
                  <button className="btn btn-secondary">Select Files</button>
                </div>
                <p className="text-sm text-gray-500">
                  Upload at least 5 high-quality photos. Clear interior and
                  exterior shots work best.
                </p>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">{t('sellerInfo')}</h2>
                <div>
                  <label className="block font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="input"
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input"
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">
                    {t('sellerType')}
                  </label>
                  <select
                    name="sellerType"
                    value={formData.sellerType}
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option value="private">Private Seller</option>
                    <option value="dealer">Dealer</option>
                  </select>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Review Your Listing</h2>
                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                  <div>
                    <p className="text-gray-600">Vehicle</p>
                    <p className="text-lg font-bold">
                      {formData.year} {formData.brand} {formData.model}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Price</p>
                    <p className="text-lg font-bold">
                      ${formData.askingPrice}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600">Mileage</p>
                    <p className="text-lg font-bold">
                      {formData.mileage} miles
                    </p>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p className="text-green-800 font-medium">
                    ✓ Ready to publish! Your listing will be live immediately.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="btn btn-outline disabled:opacity-50"
            >
              {t('back')}
            </button>

            {currentStep === steps.length - 1 ? (
              <button onClick={handleSubmit} className="btn btn-primary">
                Publish Listing
              </button>
            ) : (
              <button onClick={nextStep} className="btn btn-primary">
                {t('next')}
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
