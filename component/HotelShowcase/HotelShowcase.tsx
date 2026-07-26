'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

type Hotel = {
  _id: string;
  name: string;
  description: string;
  address: { street: string; city: string; country: string };
  amenities: string[];
  stars: number;
  rating: number;
  img: string;
};

type ApiResponse = {
  success: boolean;
  data: { result: Hotel[] };
};

export default function HotelShowcase() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [activeCity, setActiveCity] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/hotels`);
        if (!res.ok) throw new Error('Failed to fetch hotels');
        const json: ApiResponse = await res.json();
        const result = json.data.result;
        setHotels(result);
        if (result.length > 0) {
          setActiveCity(result[0].address.city);
        }
      } catch (err) {
        setErrorMessage('Could not load hotels right now.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const cities = Array.from(new Set(hotels.map((h) => h.address.city)));
  const hotelsForActiveCity = hotels.filter((h) => h.address.city === activeCity);

  if (isLoading) {
    return (
      <section className="bg-[#1C1C1D] py-16 md:py-24 px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        Loading hotels…
      </section>
    );
  }

  if (errorMessage) {
    return (
      <section className="bg-[#1C1C1D] py-16 md:py-24 px-4 sm:px-6 lg:px-8 text-center text-red-400">
        {errorMessage}
      </section>
    );
  }

  return (
    <section className="bg-[#1C1C1D] py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs tracking-[0.25em] uppercase text-gray-500 font-sans block mb-3">
            ROOM TYPE
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white">
            Inspired Lodging
          </h2>
        </div>

        {/* City Tabs */}
        <div className="flex justify-center border-b border-white/10 mb-16">
          <nav className="flex gap-8 md:gap-12 overflow-x-auto scrollbar-none pb-px" role="tablist">
            {cities.map((city) => {
              const isActive = activeCity === city;
              return (
                <button
                  key={city}
                  onClick={() => setActiveCity(city)}
                  className={`relative pb-4 text-base font-medium font-sans transition-colors duration-300 whitespace-nowrap outline-none ${
                    isActive ? 'text-[#78B800]' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {city}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#78B800] transition-all duration-300" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Hotel Grid */}
        <div className="relative min-h-[400px]">
          <div
            key={activeCity}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 animate-[fadeIn_0.35s_ease-out]"
          >
            {hotelsForActiveCity.map((hotel) => (
              <div
                key={hotel._id}
                className="group flex flex-col cursor-pointer"
              >
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#78B800] mb-3 transition-colors group-hover:text-white">
                  {hotel.address.city}, {hotel.address.country}
                </span>

                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#262627] shadow-sm">
                  <div className="w-full h-full relative transition-transform duration-400 ease-out group-hover:scale-105">
                    <Image
                      src={hotel.img}
                      alt={hotel.name}
                      width={800}
                      height={1000}
                      className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 transition-all duration-300"
                      unoptimized
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex items-end p-6">
                    <span className="text-white text-xs font-medium font-sans bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                      {'★'.repeat(hotel.stars)} · {hotel.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="font-serif text-2xl text-white group-hover:text-[#78B800] transition-colors duration-300 leading-tight">
                    {hotel.name}
                  </h3>
                  <p className="font-sans text-sm text-gray-400 mt-2 line-clamp-1">
                    {hotel.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}