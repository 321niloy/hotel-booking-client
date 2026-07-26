import React from 'react';

/* ─── Types ─── */
type TUser = {
  _id?: string;
  name?: string;
  email?: string;
};

type TRoom = {
  _id?: string;
  roomNumber?: string;
  pricePerNight?: number;
};

type THotel = {
  _id?: string;
  name?: string;
};

type TBooking = {
  _id?: string;
  userId?: TUser;
  roomId?: TRoom;
  hotelId?: THotel;
  checkInDate?: string | null;
  checkOutDate?: string | null;
  totalAmount?: number;
  bookingStatus?: string;
};

type PaymentRecord = {
  _id: string;
  bookingId?: TBooking;
  paymentStatus?: string;
  gateway?: string;
};

// 1. Fetch function inside the Server Component
async function getPaymentHistory(): Promise<PaymentRecord[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/payments/allPaymenthistory`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch payment history');
  }

  const payload = await res.json();
  if (!payload.success || !payload.data) return [];

  // Deduplicate and filter out redundant data entries
  return filterDuplicatePayments(payload.data);
}

function filterDuplicatePayments(payments: PaymentRecord[]): PaymentRecord[] {
  const uniqueBookings: Record<string, PaymentRecord> = {};
  payments.forEach((payment) => {
    const bookingId = payment.bookingId?._id;
    if (!bookingId) return;
    if (!uniqueBookings[bookingId] || payment.paymentStatus === 'Paid') {
      uniqueBookings[bookingId] = payment;
    }
  });
  return Object.values(uniqueBookings);
}

function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// 3. The Server Component Page
export default async function PaymentHistoryPage() {
  let payments: PaymentRecord[] = [];
  let errorMsg = '';

  try {
    payments = await getPaymentHistory();
  } catch (err: unknown) {
    errorMsg = err instanceof Error ? err.message : 'Something went wrong while fetching data.';
  }

  return (
    <div 
      className="min-h-screen p-8 text-[#FFFFFF]" 
      style={{ backgroundColor: '#1C1C1D', fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-10 border-b pb-6" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
          <h2 
            style={{ 
              fontFamily: "'Playfair Display', serif", 
              fontSize: '48px', 
              lineHeight: '1.2',
              color: '#FFFFFF' 
            }} 
            className="font-bold mb-2"
          >
            Payment History
          </h2>
          <p style={{ fontSize: '16px', color: 'rgba(255, 255, 255, 0.6)' }}>
            Review and track all your luxury hotel transactions and reservation records.
          </p>
        </div>

        {/* Dynamic State Management */}
        {errorMsg ? (
          <div className="p-4 rounded border border-red-500 bg-red-950/20 text-red-400" style={{ fontSize: '16px' }}>
            {errorMsg}
          </div>
        ) : payments.length === 0 ? (
          <div className="text-center py-16 rounded border border-dashed border-gray-700 text-gray-400" style={{ fontSize: '16px' }}>
            No payment transaction entries were found in your record registry.
          </div>
        ) : (
          
          /* Data Layout Table */
          <div className="overflow-x-auto rounded border" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
            <table className="min-w-full divide-y bg-[#1C1C1D]" style={{ divideColor: 'rgba(255, 255, 255, 0.1)' } as React.CSSProperties}>
              <thead style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
                <tr className="text-left font-medium tracking-wider text-gray-400" style={{ fontSize: '14px' }}>
                  <th className="px-6 py-4">Customer Details</th>
                  <th className="px-6 py-4">Hotel Property</th>
                  <th className="px-6 py-4">Room Specs</th>
                  <th className="px-6 py-4">Stay Windows</th>
                  <th className="px-6 py-4">Total Value</th>
                  <th className="px-6 py-4">Payment Status</th>
                  <th className="px-6 py-4">Booking Status</th>
                  <th className="px-6 py-4">Gateway</th>
                </tr>
              </thead>
              
              <tbody className="divide-y" style={{ divideColor: 'rgba(255, 255, 255, 0.05)' } as React.CSSProperties}>
                {payments.map((payment) => {
                  const booking = payment.bookingId || {};
                  const user = booking.userId || {};
                  const room = booking.roomId || {};
                  const hotel = booking.hotelId || {};

                  return (
                    <tr key={payment._id} className="hover:bg-white/[0.02] transition-colors" style={{ fontSize: '16px' }}>
                      
                      {/* Customer Info */}
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="font-semibold text-[#FFFFFF]">{user.name || 'N/A'}</div>
                        <div className="text-sm text-gray-400 mt-0.5">{user.email || 'N/A'}</div>
                      </td>

                      {/* Hotel Name */}
                      <td className="px-6 py-5">
                        <div 
                          className="font-bold text-[#FFFFFF]" 
                          style={{ fontFamily: "'Playfair Display', serif", fontSize: '18px' }}
                        >
                          {hotel.name || 'N/A'}
                        </div>
                      </td>

                      {/* Room Number & Price */}
                      <td className="px-6 py-5 whitespace-nowrap">
                        <div className="text-[#FFFFFF]">Room {room.roomNumber || 'N/A'}</div>
                        <div className="text-xs mt-0.5" style={{ color: '#78B800' }}>
                          {room.pricePerNight ? `৳${room.pricePerNight} / night` : 'N/A'}
                        </div>
                      </td>

                      {/* Stay Dates */}
                      <td className="px-6 py-5 whitespace-nowrap text-sm text-gray-300">
                        <div><span className="text-gray-500 font-medium">In:</span> {formatDate(booking.checkInDate)}</div>
                        <div className="mt-1"><span className="text-gray-500 font-medium">Out:</span> {formatDate(booking.checkOutDate)}</div>
                      </td>

                      {/* Total Amount */}
                      <td className="px-6 py-5 whitespace-nowrap font-bold" style={{ color: '#78B800' }}>
                        ৳{booking.totalAmount ?? '0'}
                      </td>

                      {/* Payment Status Badge */}
                      <td className="px-6 py-5 whitespace-nowrap">
                        <span 
                          className="inline-block px-3 py-1 rounded-sm text-xs font-semibold uppercase tracking-wider"
                          style={{ 
                            backgroundColor: payment.paymentStatus === 'Paid' ? 'rgba(120, 184, 0, 0.15)' : 'rgba(255, 193, 7, 0.15)',
                            color: payment.paymentStatus === 'Paid' ? '#78B800' : '#FFC107'
                          }}
                        >
                          {payment.paymentStatus || 'Pending'}
                        </span>
                      </td>

                      {/* Booking Status Badge */}
                      <td className="px-6 py-5 whitespace-nowrap">
                        <span 
                          className="inline-block px-3 py-1 rounded-sm text-xs font-semibold uppercase tracking-wider"
                          style={{ 
                            backgroundColor: booking.bookingStatus === 'Confirmed' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                            color: booking.bookingStatus === 'Confirmed' ? '#FFFFFF' : 'rgba(255, 255, 255, 0.4)'
                          }}
                        >
                          {booking.bookingStatus || 'N/A'}
                        </span>
                      </td>

                      {/* Gateway */}
                      <td className="px-6 py-5 whitespace-nowrap text-xs font-mono text-gray-400 tracking-wide">
                        {payment.gateway || 'N/A'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}