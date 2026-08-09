"use client";

import React, { useState } from "react";

export default function ShippingTracker() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleConfirmPayment = () => {
    setPaymentSuccess(true);
    setTimeout(() => {
      setShowPaymentModal(false);
    }, 1500);
  };

  return (
    <div className="w-full space-y-10 py-6">
      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-2xl space-y-4 relative animate-fade-in">
            <button
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 font-bold text-lg"
            >
              ✕
            </button>

            <h3 className="font-['Lato'] font-bold text-xl text-[#2E3D83] border-b pb-2">
              Complete Payment
            </h3>

            {paymentSuccess ? (
              <div className="text-center py-6 space-y-2">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <h4 className="font-bold text-lg text-emerald-700">Payment Successful!</h4>
                <p className="text-xs text-gray-600">Your payment of $60,000 has been verified.</p>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="bg-gray-50 p-3 rounded space-y-1">
                  <div className="flex justify-between font-medium">
                    <span>Vehicle:</span>
                    <span>Audi Q3 / Range Rover</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#2E3D83]">
                    <span>Total Amount Due:</span>
                    <span>$60,000</span>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-600 mb-1 font-medium">Card Number</label>
                  <input
                    type="text"
                    placeholder="4532 •••• •••• 8923"
                    className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#2E3D83]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-gray-600 mb-1 font-medium">Expiry</label>
                    <input
                      type="text"
                      placeholder="08/28"
                      className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#2E3D83]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-600 mb-1 font-medium">CVV</label>
                    <input
                      type="password"
                      placeholder="•••"
                      className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#2E3D83]"
                    />
                  </div>
                </div>

                <button
                  onClick={handleConfirmPayment}
                  className="w-full bg-[#2E3D83] hover:bg-[#202c61] text-white py-3 rounded font-bold text-sm shadow transition-colors mt-2"
                >
                  Pay $60,000 Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Steps of Payment Section */}
      <div className="w-full max-w-[1240px] mx-auto pt-8">
        <h2 className="font-['Lato'] font-bold text-[28px] md:text-[32px] text-gray-900 mb-8 text-center">
          Steps of Payment (Just update the component)
        </h2>

        <div className="space-y-6">
          {/* Row 1: Shipping In Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Left Card: Info */}
            <div className="lg:col-span-5 bg-[#EEF4FF] rounded-lg p-4 border border-[#D0E0FF] shadow-sm">
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div>
                  <span className="font-bold text-gray-800 block">23/05/2022</span>
                  <span className="text-[10px] text-gray-500">Winning Date</span>
                </div>
                <div>
                  <span className="font-bold text-gray-800 block">06:00pm</span>
                  <span className="text-[10px] text-gray-500">End Time</span>
                </div>
                <div>
                  <span className="font-bold text-emerald-600 block">$60,000</span>
                  <span className="text-[10px] text-gray-500">Winning Bid</span>
                </div>
                <div>
                  <span className="font-bold text-gray-800 block">279621</span>
                  <span className="text-[10px] text-gray-500">Lot No</span>
                </div>
              </div>
            </div>

            {/* Right Card: Shipping Step Bar */}
            <div className="lg:col-span-7 bg-white rounded-lg p-4 border border-gray-200 shadow-sm flex flex-col justify-between h-full">
              <div className="flex justify-between items-center text-xs text-gray-600 mb-4 px-2">
                <div>
                  <span className="font-bold text-gray-800 block">25/04/2022</span>
                  <span className="text-[10px] text-gray-400">Payment Date</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-800 block">25/06/2022</span>
                  <span className="text-[10px] text-gray-400">Expected Delivery Date</span>
                </div>
              </div>

              {/* Progress Line */}
              <div className="relative px-6 pb-2">
                <div className="w-full bg-gray-200 h-1 rounded-full relative">
                  <div className="bg-emerald-500 h-full w-[50%] rounded-full"></div>
                </div>

                <div className="flex justify-between items-center -mt-2.5 text-[11px]">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    </div>
                    <span className="mt-1 text-emerald-600 font-semibold">Ready For Shipping</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    </div>
                    <span className="mt-1 text-emerald-600 font-medium">In Transit</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-white border-2 border-gray-300 rounded-full"></div>
                    <span className="mt-1 text-gray-400">Delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Fully Delivered */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Left Card: Info */}
            <div className="lg:col-span-5 bg-[#EEF4FF] rounded-lg p-4 border border-[#D0E0FF] shadow-sm">
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div>
                  <span className="font-bold text-gray-800 block">15/05/2023</span>
                  <span className="text-[10px] text-gray-500">Winning Date</span>
                </div>
                <div>
                  <span className="font-bold text-gray-800 block">06:00pm</span>
                  <span className="text-[10px] text-gray-500">End Time</span>
                </div>
                <div>
                  <span className="font-bold text-emerald-600 block">$60,000</span>
                  <span className="text-[10px] text-gray-500">Winning Bid</span>
                </div>
                <div>
                  <span className="font-bold text-gray-800 block">279621</span>
                  <span className="text-[10px] text-gray-500">Lot No</span>
                </div>
              </div>
            </div>

            {/* Right Card: Shipping Step Bar (All Green Checks) */}
            <div className="lg:col-span-7 bg-white rounded-lg p-4 border border-gray-200 shadow-sm flex flex-col justify-between h-full">
              <div className="flex justify-between items-center text-xs text-gray-600 mb-4 px-2">
                <div>
                  <span className="font-bold text-gray-800 block">26/05/2022</span>
                  <span className="text-[10px] text-gray-400">Payment Date</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-800 block">25/06/2022</span>
                  <span className="text-[10px] text-gray-400">Vehicle Delivered</span>
                </div>
              </div>

              {/* Progress Line All Green */}
              <div className="relative px-6 pb-2">
                <div className="w-full bg-emerald-500 h-1 rounded-full relative"></div>

                <div className="flex justify-between items-center -mt-2.5 text-[11px]">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                      ✓
                    </div>
                    <span className="mt-1 text-emerald-600 font-semibold">Ready For Shipping</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                      ✓
                    </div>
                    <span className="mt-1 text-emerald-600 font-semibold">In Transit</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-emerald-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                      ✓
                    </div>
                    <span className="mt-1 text-emerald-600 font-semibold">Delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Bidding Has Ended */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Left Card: Info */}
            <div className="lg:col-span-5 bg-[#EEF4FF] rounded-lg p-4 border border-[#D0E0FF] shadow-sm">
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div>
                  <span className="font-bold text-gray-800 block">01/05/2023</span>
                  <span className="text-[10px] text-gray-500">Winning Date</span>
                </div>
                <div>
                  <span className="font-bold text-gray-800 block">06:00pm</span>
                  <span className="text-[10px] text-gray-500">End Time</span>
                </div>
                <div>
                  <span className="font-bold text-emerald-600 block">$60,000</span>
                  <span className="text-[10px] text-gray-500">Winning Bid</span>
                </div>
                <div>
                  <span className="font-bold text-gray-800 block">279621</span>
                  <span className="text-[10px] text-gray-500">Lot No</span>
                </div>
              </div>
            </div>

            {/* Right Card: Red Bidding Has Ended */}
            <div className="lg:col-span-7 bg-white rounded-lg p-6 border border-gray-200 shadow-sm flex items-center justify-center">
              <h4 className="font-bold text-red-500 text-lg md:text-xl">
                Bidding has ended
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
