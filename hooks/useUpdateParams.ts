'use client';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export function useUpdateParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setParam = (key: string, value: string | number | null) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, String(value));
    } else {
      params.delete(key);
    }

    // Reset back to page 1 whenever criteria adjustments change result sizes
    if (key !== 'page') {
      params.set('page', '1');
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  const setParams = (filters: Record<string, string | number | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(filters).forEach(([key, value]) => {
      if (value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, String(value));
      }
    });

    if (!('page' in filters)) {
      params.set('page', '1');
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  return { setParam, setParams, searchParams };
}
