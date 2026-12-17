import { useState, useEffect, useCallback } from 'react';
import api from '../api.js';

// GET a URL and expose { data, loading, error, refetch }.
// `loading` is only true for the first load of a URL; refetch() updates silently.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await api.get(url);
      setData(res.data);
      setError(null);
    } catch (e) {
      setError(e.response?.status === 404 ? 'Not found.' : 'Could not load data. Is the API running?');
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    setLoading(true);
    load();
  }, [load]);

  return { data, loading, error, refetch: load };
}
