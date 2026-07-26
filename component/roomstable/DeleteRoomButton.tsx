'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface DeleteRoomButtonProps {
  roomId: string;
}

export default function DeleteRoomButton({ roomId }: DeleteRoomButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm('Are you completely sure you want to delete this room layout from the inventory?')) return;

    setIsDeleting(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
      
      // Dynamic route connection targeting your custom API rules
      const res = await fetch(`${backendUrl}/api/v1/rooms/${roomId}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Server rejected deletion handler payload verification.');

      // Refresh the active server component row nodes live
      router.refresh();
    } catch (err: any) {
      alert(err?.message || 'Error occurred while deleting room.');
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
