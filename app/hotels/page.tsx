import React, { Suspense } from "react";
import axios from "axios";
import Header from "../../component/hotels/Header";
import FilterBar from "../../component/hotels/FilterBar";
import SidebarFilters from "../../component/hotels/sidebarFilter";
import HotelsGrid from "../../component/hotels/HotelsGrid";
import Pagination from "../../component/hotels/Pagination";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    stars?: string;
    type?: string;
    city?: string;
    minPrice?: string;
    maxPrice?: string;
    amenities?: string;
  }>;
}

function normalizeHotelCity(hotel: any) {
  const directCity = hotel?.city;
  if (directCity) return String(directCity).toLowerCase();

  const address = hotel?.address;
  if (!address) return "";
  if (typeof address === "string") return address.toLowerCase();
  return String(address.city || address.cityName || "").toLowerCase();
}

function applyFallbackFilters(hotels: any[], filters: { city: string; minPrice: string; maxPrice: string; amenities: string; type: string; stars: string; }) {
  const cityFilter = filters.city?.toLowerCase() || "";
  const starsFilter = String(filters.stars || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean)
    .map((value) => Number(value))
    .filter((value) => !Number.isNaN(value));
  const typeFilter = String(filters.type || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  const amenityFilter = String(filters.amenities || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  const minPrice = Number(filters.minPrice || "0");
  const maxPrice = Number(filters.maxPrice || "");

  return hotels.filter((hotel) => {
    if (cityFilter) {
      const hotelCity = normalizeHotelCity(hotel);
      if (!hotelCity.includes(cityFilter)) return false;
    }

    if (starsFilter.length > 0) {
      const hotelStars = Number(hotel?.stars);
      if (!starsFilter.includes(hotelStars)) return false;
    }

    if (typeFilter.length > 0) {
      const hotelType = String(hotel?.type || "").toLowerCase();
      if (!typeFilter.includes(hotelType)) return false;
    }

    if (!Number.isNaN(minPrice) && minPrice > 0) {
      if (Number(hotel?.price) < minPrice) return false;
    }

    if (!Number.isNaN(maxPrice) && maxPrice > 0) {
      if (Number(hotel?.price) > maxPrice) return false;
    }

    if (amenityFilter.length > 0) {
      const hotelAmenities = (hotel?.amenities || []).map((amenity: string) => amenity.toLowerCase());
      if (!amenityFilter.every((amenity) => hotelAmenities.includes(amenity))) return false;
    }

    return true;
  });
}

async function getHotelsFromDatabase(
  search = "",
  page = "1",
  stars = "",
  type = "",
  city = "",
  minPrice = "",
  maxPrice = "",
  amenities = ""
) {
  try {
    const params: Record<string, string> = { page, limit: "9" };

    if (search) params.search = search;
    if (stars) params.stars = stars;
    if (type) params.type = type;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (amenities) params.amenities = amenities;
    // City filtering is applied in the frontend because the backend does not support `city` reliably.

    const response = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/hotels`, {
      params,
    });
    
    // Debug helper (you can remove this once verified)
    console.log("Database Response Data Shape:", response.data);

    const hotelDataContainer = response.data?.data ?? response.data;
    const rawHotels = Array.isArray(hotelDataContainer)
      ? hotelDataContainer
      : hotelDataContainer?.result
      ?? hotelDataContainer?.hotels
      ?? response.data?.result
      ?? response.data?.hotels
      ?? [];

    const hasServerFilters = Boolean(city || minPrice || maxPrice || amenities || type || stars);
    const filteredHotels = hasServerFilters ? applyFallbackFilters(rawHotels, { city, minPrice, maxPrice, amenities, type, stars }) : rawHotels;
    const filteredTotal = filteredHotels.length;

    const totalPages = hotelDataContainer?.meta?.totalPage || response.data?.totalPages || 1;
    const totalResultsFromMeta = hotelDataContainer?.meta?.total || response.data?.totalResults;

    return {
      hotels: filteredHotels,
      totalPages,
      totalResults: hasServerFilters ? filteredTotal : totalResultsFromMeta ?? filteredTotal,
    };
  } catch (error) {
    console.error("Central global database request failure:", error);
    return { hotels: [], totalPages: 1, totalResults: 0 };
  }
}

export default async function HotelsPage({ searchParams }: PageProps) {
  // Read state keys out of our Central URL Store
  const { search, page, stars, type, city, minPrice, maxPrice, amenities } = await searchParams;

  const currentSearch = search || "";
  const currentPage = page || "1";
  const currentStars = stars || "";
  const currentType = type || "";
  const currentCity = city || "";
  const currentMinPrice = minPrice || "";
  const currentMaxPrice = maxPrice || "";
  const currentAmenities = amenities || "";

  // Fetch updated data from store
  const { hotels, totalPages, totalResults } = await getHotelsFromDatabase(
    currentSearch,
    currentPage,
    currentStars,
    currentType,
    currentCity,
    currentMinPrice,
    currentMaxPrice,
    currentAmenities
  );

  return (
    <div className="bg-[#1C1C1D] min-h-screen text-white">
      <Header />
      
      {/* Client components listen to parameters automatically without prop drilling */}
      <FilterBar />

      <div className="flex flex-col md:flex-row w-full mx-auto md:px-12 py-8 container gap-6">
        <SidebarFilters />
        
        <div className="flex-1 flex flex-col gap-4">
          {/* Server Component directly displays the centralized data */}
          <HotelsGrid 
            hotels={hotels} 
            currentPage={Number(currentPage)} 
            totalPages={totalPages} 
            totalResults={totalResults}
          />         
          <Suspense fallback={<div className="h-11 w-full bg-neutral-900 animate-pulse rounded-xl" />}>
            <Pagination currentPage={Number(currentPage)} totalPages={totalPages} baseUrl="/hotels" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
