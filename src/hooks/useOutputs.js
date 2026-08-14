/**
 * useOutputs — version history for one output type on one prospect.
 *
 * Outputs are always drafts, always versioned: regenerating never overwrites,
 * it creates a new version, and the rep's edits are tracked separately from the
 * original generated text (spec Flow 4). Newest version first. All access goes
 * through the swappable storage layer.
 */
import { useCallback, useEffect, useState } from 'react';
import { storage } from '../services/storage';

export function useOutputs(prospectId, type) {
  const pid = Number(prospectId);
  const [outputs, setOutputs] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const all = await storage.outputs.list({ prospectId: pid, type });
    all.sort((a, b) => b.version - a.version); // newest first
    setOutputs(all);
    setLoading(false);
  }, [pid, type]);

  useEffect(() => {
    load();
  }, [load]);

  const nextVersion = outputs.reduce((max, o) => Math.max(max, o.version), 0) + 1;

  /** Persist a freshly generated version and return it. */
  const createVersion = useCallback(
    async ({ contentHtml, inputSnapshot }) => {
      const created = await storage.outputs.create({
        prospectId: pid,
        type,
        version: nextVersion,
        content: contentHtml,
        editedContent: '',
        isEdited: false,
        inputSnapshot: inputSnapshot || {},
      });
      await load();
      return created;
    },
    [pid, type, nextVersion, load],
  );

  /** Save the rep's edited HTML for a version, preserving the original. */
  const saveEdit = useCallback(
    async (id, editedHtml) => {
      const updated = await storage.outputs.update(id, {
        editedContent: editedHtml,
        isEdited: true,
      });
      await load();
      return updated;
    },
    [load],
  );

  return { outputs, loading, nextVersion, createVersion, saveEdit, reload: load };
}
