/**
 * useProspect — load, save, and delete a single prospect.
 *
 * Prospect profiles are living documents (spec §4.2 / principle 5, "context
 * compounds over time"): they start minimal and get richer after every
 * interaction. This hook backs the detail screen where that accumulation
 * happens. All access goes through the swappable storage service.
 */
import { useCallback, useEffect, useState } from 'react';
import { storage } from '../services/storage';
import { useApp } from '../context/AppContext';

/** Create a prospect and return it. Standalone (not a hook) so the creation
 *  screen can call it directly; callers refresh the app's prospect list. */
export async function createProspect(data) {
  return storage.prospects.create(data);
}

export function useProspect(id) {
  const numericId = Number(id);
  const { refreshProspects } = useApp();
  const [prospect, setProspect] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const record = await storage.prospects.get(numericId);
    setProspect(record || null);
    setNotFound(!record);
    setLoading(false);
  }, [numericId]);

  useEffect(() => {
    load();
  }, [load]);

  /** Patch the prospect. Refreshes the sidebar so a renamed company updates. */
  const save = useCallback(
    async (patch) => {
      setSaving(true);
      try {
        const updated = await storage.prospects.update(numericId, patch);
        setProspect(updated);
        await refreshProspects();
        return updated;
      } finally {
        setSaving(false);
      }
    },
    [numericId, refreshProspects],
  );

  const remove = useCallback(async () => {
    await storage.prospects.remove(numericId);
    await refreshProspects();
  }, [numericId, refreshProspects]);

  return { prospect, loading, saving, notFound, save, remove, reload: load };
}
