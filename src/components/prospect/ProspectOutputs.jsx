/**
 * ProspectOutputs — the Outputs tab: the five things Parallax generates for a
 * prospect, as one continuous card (Claude Design). Each row shows generated
 * status (date + read time) or "Not generated yet", with an Open/Generate link.
 * Outputs are always the rep's move to trigger — never automatic (CLAUDE.md).
 */
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../../services/storage';
import { htmlToText } from '../../lib/html';

const OUTPUTS = [
  { type: 'prospect-brief', slug: 'brief', name: 'Prospect Brief' },
  { type: 'talking-points', slug: 'talking-points', name: 'Demo Talking Points' },
  { type: 'script', slug: 'script', name: 'Demo Script' },
  { type: 'one-pager', slug: 'one-pager', name: 'Follow-up One-Pager' },
  { type: 'discovery-questions', slug: 'questions', name: 'Discovery Questions' },
];

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function readTime(html) {
  const words = htmlToText(html || '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export default function ProspectOutputs({ prospectId }) {
  const navigate = useNavigate();
  const [byType, setByType] = useState({});

  useEffect(() => {
    let alive = true;
    storage.outputs.list({ prospectId: Number(prospectId) }).then((all) => {
      if (!alive) return;
      // Latest version per type.
      const map = {};
      for (const o of all) {
        if (!map[o.type] || o.version > map[o.type].version) map[o.type] = o;
      }
      setByType(map);
    });
    return () => {
      alive = false;
    };
  }, [prospectId]);

  return (
    <div className="max-w-3xl overflow-hidden rounded-lg border border-border bg-surface-card">
      {OUTPUTS.map((o, i) => {
        const latest = byType[o.type];
        const generated = Boolean(latest);
        const content = latest ? (latest.isEdited ? latest.editedContent : latest.content) : '';
        return (
          <button
            key={o.type}
            type="button"
            onClick={() => navigate(`/prospect/${prospectId}/${o.slug}`)}
            className={`flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-surface-bg ${
              i > 0 ? 'border-t border-border' : ''
            }`}
          >
            <div className="min-w-0">
              <p className="font-body text-[15px] font-semibold text-text-primary">{o.name}</p>
              <p className={`mt-0.5 text-xs ${generated ? 'text-text-secondary' : 'text-text-muted'}`}>
                {generated
                  ? `Generated ${formatDate(latest.createdAt)} · ${readTime(content)} min read${latest.isEdited ? ' · edited' : ''}`
                  : 'Not generated yet'}
              </p>
            </div>
            <span className={`shrink-0 text-sm font-semibold ${generated ? 'text-accent-strong' : 'text-accent'}`}>
              {generated ? 'Open →' : 'Generate →'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
