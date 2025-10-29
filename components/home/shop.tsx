'use client';
import { Truck, Box, Shield } from 'lucide-react';

export default function ShippingOptions() {
  return (
    <div className="bg-[#976646] text-white py-16">
      <div className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-2">🌐 Global Shipping by India Post</h2>
        <p className="text-md mb-12">
          Leveraging India Post's extensive network to deliver authentic Indian craftsmanship to the global diaspora with reliability and care.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-center gap-6 px-4">
        {/* Express Delivery */}
        <div className="bg-[#704214] rounded-lg p-6 text-center shadow-md w-full md:w-1/3">
          <div className="flex justify-center mb-4">
            <Truck size={40} />
          </div>
          <h3 className="text-xl font-bold mb-2">Express Delivery</h3>
          <p className="text-sm mb-2">
            Priority international shipping with tracking for time-sensitive deliveries
          </p>
          <p className="font-semibold">7–10 business days</p>
        </div>

        {/* Standard Shipping */}
        <div className="bg-[#704214] rounded-lg p-6 text-center shadow-md w-full md:w-1/3">
          <div className="flex justify-center mb-4">
            <Box size={40} />
          </div>
          <h3 className="text-xl font-bold mb-2">Standard Shipping</h3>
          <p className="text-sm mb-2">
            Economical international delivery with insurance and tracking
          </p>
          <p className="font-semibold">14–21 business days</p>
        </div>

        {/* Secure Packaging */}
        <div className="bg-[#704214] rounded-lg p-6 text-center shadow-md w-full md:w-1/3">
          <div className="flex justify-center mb-4">
            <Shield size={40} />
          </div>
          <h3 className="text-xl font-bold mb-2">Secure Packaging</h3>
          <p className="text-sm mb-2">
            Special handling for fragile and valuable traditional items
          </p>
          <p className="font-semibold">Added protection</p>
        </div>
      </div>

      <div className="text-center mt-10">
        <button className="bg-white text-[#e86c60] font-semibold py-2 px-6 rounded hover:bg-gray-100 transition">
          Shipping Details
        </button>
      </div>
    </div>
  );
}
