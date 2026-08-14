/**
 * Column-mapping prompt for CSV/spreadsheet import (spec Flow 2b).
 *
 * Claude reads the headers and a few sample rows and guesses which Envision
 * field each column corresponds to — the ten-second version of a tedious manual
 * mapping. It's only a suggestion; the rep reviews and adjusts every mapping
 * before anything is imported.
 */
import { FIELD_OPTIONS } from '../lib/importMapping';

export function buildColumnMappingPrompt(headers, sampleRows) {
  const fieldList = FIELD_OPTIONS.filter(([v]) => v !== 'skip')
    .map(([v, label]) => `  "${v}" — ${label}`)
    .join('\n');

  return `You are helping import a prospect spreadsheet into Envision, a B2B sales tool. Map each spreadsheet column to the Envision prospect field it best corresponds to, or to "skip" if it doesn't correspond to anything useful.

ENVISION FIELDS:
${fieldList}
  "skip" — this column doesn't map to anything

SPREADSHEET COLUMNS (exact header strings):
${JSON.stringify(headers)}

SAMPLE ROWS (first few, for context):
${JSON.stringify(sampleRows, null, 2)}

Return ONLY a JSON object — no prose, no markdown fences — mapping each exact header string to one field key from the list above (or "skip"). Every header must appear exactly once as a key. Use the sample values, not just the header names, to decide: e.g. a column headed "Org" whose values are company names maps to "companyName"; a "Title" column of job titles maps to "contactRole". Map at most one column to "companyName". If unsure, use "skip".

Return the JSON object only.`;
}
