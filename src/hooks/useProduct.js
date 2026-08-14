/**
 * useProduct — load and save the rep's product context.
 *
 * Phase 1 keeps a single product profile (the Individual plan's "1 product
 * profile"); the rep sets it up once and it grounds every prospect's outputs.
 * The data model already supports multiple products (prospects carry a
 * productId), so this can grow into a picker later without a schema change —
 * for now we transparently load-or-create the first one.
 */
import { useCallback, useEffect, useState } from 'react';
import { storage } from '../services/storage';
import { useApp } from '../context/AppContext';

export function useProduct() {
  const { refreshProducts } = useApp();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const all = await storage.products.list();
      if (active) {
        setProduct(all[0] || null);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  /**
   * Persist the product. Creates the record on first save, updates thereafter.
   * Returns the saved product. Keeps the sidebar/dashboard nudges in sync.
   */
  const save = useCallback(
    async (data) => {
      setSaving(true);
      try {
        let saved;
        if (product?.id) {
          saved = await storage.products.update(product.id, data);
        } else {
          saved = await storage.products.create(data);
        }
        setProduct(saved);
        await refreshProducts();
        return saved;
      } finally {
        setSaving(false);
      }
    },
    [product, refreshProducts],
  );

  return { product, loading, saving, save };
}
