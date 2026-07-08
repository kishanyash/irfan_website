import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

/**
 * Loads published products for the public site (or all products for admin
 * screens via { includeUnpublished: true }) and splits them into the
 * catalogue models vs. the custom/bespoke models.
 */
export function useProducts({ includeUnpublished = false } = {}) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    let query = supabase.from('products').select('*').order('display_order');
    if (!includeUnpublished) query = query.eq('is_published', true);
    const { data, error: err } = await query;
    if (err) setError(err.message);
    else setRows(data ?? []);
    setLoading(false);
  }, [includeUnpublished]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    rows,
    products: rows.filter((r) => !r.is_custom),
    customModels: rows.filter((r) => r.is_custom),
    loading,
    error,
    refresh,
  };
}
