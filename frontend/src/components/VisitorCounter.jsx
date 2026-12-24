import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/views';

export function VisitorCounter() {
  const [count, setCount] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isActive = true;

    async function loadVisitorCount() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        if (typeof data?.count !== 'number') {
          throw new Error('Invalid visitor count response');
        }

        if (isActive) {
          setCount(data.count);
        }
      } catch {
        if (isActive) {
          setError(true);
        }
      }
    }

    loadVisitorCount();

    return () => {
      isActive = false;
    };
  }, []);

  if (error) {
    return (
      <span className="font-label text-[11px] lg:text-[12px] font-medium text-on-surface-variant tabular-nums">
        Views unavailable (offline mode)
      </span>
    );
  }

  if (count === null) {
    return (
      <span className="font-label text-[11px] lg:text-[12px] font-medium text-on-surface-variant tabular-nums">
        Loading views…
      </span>
    );
  }

  return (
    <span className="font-label text-[11px] lg:text-[12px] font-medium text-[#0B5CAD] tabular-nums">
      Live visitor count: {count}
    </span>
  );
}
