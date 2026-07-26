'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // Imported the Next.js router hook

interface DeleteHotelButtonProps {
  hotelId: string;
}

export default function DeleteHotelButton({ hotelId }: DeleteHotelButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter(); // Initialize router instance

  const handleDelete = async () => {
    if (!confirm('Are you completely sure you want to delete this hotel?')) return;

    setIsDeleting(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
      const res = await fetch(`${backendUrl}/api/v1/hotels/${hotelId}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Failed to delete hotel resource.');

      // Safely tells the Server Component to update its data arrays
      router.refresh();
    } catch (err: any) {
      alert(err?.message || 'Error occurred during deletion.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="px-4 py-2 text-sm font-semibold rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
    >
      {isDeleting ? 'Deleting...' : 'Delete'}
    </button>
  );
}
