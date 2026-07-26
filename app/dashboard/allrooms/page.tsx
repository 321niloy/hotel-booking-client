import React from 'react';
// Verify these paths accurately map to your active client action button directories
import DeleteRoomButton from '../../../component/roomstable/DeleteRoomButton';
import EditRoomModalButton from '../../../component/roomstable/EditRoomModalButton';

export interface THotelShort {
  _id: string;
  name: string;
}



export interface TRoom {
  _id: string;
  hotelId: string;
  roomNumber: string;
  type: string;
  pricePerNight: number;
  maxGuests: number;
  isDeleted: boolean; // Make sure this is a strict boolean, not optional
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}


export default async function AllRoomsPage() {
  let hotelsList: THotelShort[] = [];
  // Key-Value dictionary mapping hotelId string -> TRoom[] array records
  let groupedRoomsData: Record<string, TRoom[]> = {};
  let globalError: string | null = null;

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';

    // 1. Fetch entire active hotel registry array
   const hotelsRes = await fetch(`${backendUrl}/api/v1/hotels?limit=100`, {
  next: { revalidate: 0 }
});

    if (!hotelsRes.ok) throw new Error('Could not pull base hotel metadata inventories.');

    const hotelsJson = await hotelsRes.json();
    const rawHotels = hotelsJson?.data?.result || hotelsJson?.data || [];
    hotelsList = Array.isArray(rawHotels) ? rawHotels : [];

    // 2. Map through each hotel dynamically on the server and load corresponding nested room sets
    if (hotelsList.length > 0) {
      const roomFetchPromises = hotelsList.map(async (hotel) => {
        try {
          const roomRes = await fetch(`${backendUrl}/api/v1/rooms/${hotel._id}`, {
            next: { revalidate: 0 }
          });
          
          if (!roomRes.ok) return { hotelId: hotel._id, rooms: [] };
          
          const roomJson = await roomRes.json();
          // Extract arrays safely depending on backend wrappers
          const extractedRooms = roomJson?.data || roomJson || [];
          return {
            hotelId: hotel._id,
            rooms: Array.isArray(extractedRooms) ? extractedRooms : []
          };
        } catch {
          // Soft-catch errors for an isolated hotel down-link to avoid breaking whole page cycle
          return { hotelId: hotel._id, rooms: [] };
        }
      });

      const resolvedRoomBlocks = await Promise.all(roomFetchPromises);
      
      // Reduce the structured dataset results back down into map cache reference buckets
      resolvedRoomBlocks.forEach((block) => {
        groupedRoomsData[block.hotelId] = block.rooms;
      });
    }
  } catch (err: any) {
    globalError = err?.message || 'Failed connecting to database infrastructure pipelines.';
  }

  if (globalError) {
    return (
      <div className="min-h-screen bg-[#1C1C1D] p-8 font-['Inter',sans-serif]">
        <div className="w-full p-8 text-center text-red-400 bg-black/40 border border-red-500/20 rounded-3xl max-w-7xl mx-auto">
          <p className="text-sm font-medium">⚠️ Operational Connection Failure: {globalError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1C1C1D] text-white p-4 sm:p-8 font-['Inter',sans-serif]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main Header Presentation Section Block */}
        <div>
          <h1 className="font-['Playfair_Display',serif] text-[48px] sm:text-[64px] font-bold text-white tracking-tight leading-tight">
            Luxury Stays Around the World
          </h1>
          <p className="text-white/40 text-sm mt-2">
            Managing room segments structured underneath distinct registered resort properties.
          </p>
        </div>

        {hotelsList.length === 0 ? (
          <div className="w-full p-12 text-center text-white/30 border border-white/5 bg-black/10 rounded-3xl">
            No base hotel profiles found inside system registries.
          </div>
        ) : (
          hotelsList.map((hotel) => {
            const currentHotelRooms = groupedRoomsData[hotel._id] || [];

            return (
              <div key={hotel._id} className="space-y-4 border-b border-white/5 pb-10 last:border-none last:pb-0">
                {/* Visual Section Divider Row displaying Active target Hotel metadata */}
                <div className="flex items-baseline gap-3 pt-4">
                  <span className="text-xs font-bold tracking-widest text-[#78B800] uppercase bg-[#78B800]/10 px-2.5 py-1 rounded-md">
                    PROPERTY HOUSING
                  </span>
                  <h3 className="font-['Playfair_Display',serif] text-[24px] font-bold text-white tracking-tight hover:text-[#78B800] transition-colors">
                    {hotel.name}
                  </h3>
                  <span className="text-xs text-white/30 font-light">
                    ({currentHotelRooms.length} room{currentHotelRooms.length !== 1 ? 's' : ''} found)
                  </span>
                </div>

                {/* Rooms Grid Data Sheet Table Block Elements */}
                {currentHotelRooms.length === 0 ? (
                  <div className="p-6 text-center text-xs font-light tracking-wide text-white/20 bg-black/10 rounded-2xl border border-white/5 border-dashed">
                    No active layout suites configured inside this structural destination.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-white/5 bg-black/20 shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/[0.01]">
                          <th className="px-6 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Room Code</th>
                          <th className="px-6 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider">Category</th>
                          <th className="px-6 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider text-center">Max Occupancy</th>
                          <th className="px-6 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider text-center">Price Per Night</th>
                          <th className="px-6 py-3.5 text-xs font-semibold text-white/40 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {currentHotelRooms.map((room) => (
                          <tr key={room._id} className="hover:bg-white/[0.01] transition-colors duration-150 group">
                            <td className="px-6 py-4 font-mono text-sm font-semibold text-[#78B800]">
                              #{room.roomNumber}
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-white/80">
                              {room.type}
                            </td>
                            <td className="px-6 py-4 text-sm text-white/60 text-center">
                              {room.maxGuests} Guest{room.maxGuests !== 1 ? 's' : ''}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <span className="text-[16px] font-bold text-white font-mono">
                                ${room.pricePerNight}
                              </span>
                              <span className="text-[11px] text-white/30 block">USD / Night</span>
                            </td>
                            <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                              {/* Clean sub-components mapping unique room IDs */}
                              <EditRoomModalButton room={room} />
                              <DeleteRoomButton roomId={room._id} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
