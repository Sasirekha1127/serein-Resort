import { useEffect, useState } from 'react';

/**
 * Simulates an async data fetch over local mock data so pages can
 * demonstrate loading states without needing a real backend.
 */
export function useMockFetch(data, delay = 500) {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setResult(data);
      setLoading(false);
    }, delay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data: result, loading };
}
