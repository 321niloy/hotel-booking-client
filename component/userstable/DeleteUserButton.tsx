'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

interface DeleteUserButtonProps {
  userId: string;
}

export default function DeleteUserButton({ userId }: DeleteUserButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm('Are you completely sure you want to remove this user from the system?')) return;

    setIsDeleting(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
      
      // Fires target route structure matching your specifications
      const res = await fetch(`${backendUrl}/api/v1/users/${userId}`, {
        method: 'DELETE',
      });

      if (!res.ok) throw new Error('Server rejected deletion handler.');

      router.refresh(); // Triggers server table to refresh live data arrays
    } catch (err: any) {
      alert(err?.message || 'Error executing action.');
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
      {isDeleting ? 'Removing...' : 'Delete'}
    </button>
  );
}
