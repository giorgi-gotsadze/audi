import { useState, useEffect } from 'react';

export default function useDictionary(word) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!word) return;

    const fetchData = async () => {
      setLoading(true);
      setError(false);
      setData(null);

      try {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (!res.ok) throw new Error('Not found');
        const json = await res.json();
        setData(json[0]);
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [word]);

  return { data, loading, error };
}
