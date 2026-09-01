/**
 * storage.js — the single data-access boundary for Parallax.
 *
 * Every read/write goes through the small, uniform interface exported at the
 * bottom of this file (list / get / create / update / remove, plus a couple of
 * relationship helpers). Components and hooks never touch Dexie directly. That
 * indirection is deliberate: Phase 1 persists to IndexedDB with no backend, but
 * Phase 2 swaps this file's internals for Supabase/Firebase without any caller
 * needing to change. Keep the interface stable; change the implementation.
 *
 * See docs/parallax-spec.md §9.3 for the data model this mirrors.
 */
import Dexie from 'dexie';

// The schema strings below list only the INDEXED fields Dexie needs for
// lookups. The full object shape (all the other fields) is documented in the
// spec and enforced by the factory helpers in this file, not by Dexie — Dexie
// stores whatever object you hand it.
const db = new Dexie('envision');

db.version(1).stores({
  products: '++id, name, createdAt',
  prospects: '++id, productId, companyName, pipelineStage, createdAt, updatedAt',
  research: '++id, prospectId, type, status, createdAt',
  outputs: '++id, prospectId, type, version, createdAt',
  notes: '++id, prospectId, createdAt',
});

const now = () => new Date().toISOString();

/**
 * Default shapes. These document the full record structure in one place and
 * guarantee new records always have every field present (so the UI never has
 * to guard against `undefined` on a field the spec promised). Callers pass a
 * partial; the factory fills the rest.
 */
const defaults = {
  products: () => ({
    name: '',
    valueProps: [],
    features: [],
    differentiators: [],
    objections: [],
    caseStudies: [],
    limitations: [],
    rawDocuments: [],
    tone: 'professional',
    // "My tone": the rep's own voice — written guidance plus writing samples
    // the model emulates (style only). Only used when tone === 'my-tone'.
    toneGuide: { instructions: '', samples: [] }, // samples: [{ name, content }]
    // Sales frameworks the team sells with (spec §4.7, Phase 1 = prompt-level).
    // Empty strings mean "no framework"; each category is independent.
    frameworks: { qualification: '', discovery: '', messaging: '' },
    createdAt: now(),
    updatedAt: now(),
  }),
  prospects: () => ({
    productId: null,
    companyName: '',
    // Website / domain — the disambiguation anchor. A company name alone is
    // ambiguous (many businesses share one); the domain lets research confirm
    // it's looking at the right company before reporting anything.
    website: '',
    industry: '',
    industryDetail: '',
    companySize: '',
    contactName: '',
    contactRole: '',
    contactFunctionalArea: '',
    currentTools: [],
    painPoints: [],
    triggerEvent: '',
    successCriteria: '',
    stakeholders: [],
    timeline: '',
    urgency: 'exploring',
    competitors: [],
    freeformNotes: '',
    researchAccepted: {},
    pipelineStage: 'research',
    createdAt: now(),
    updatedAt: now(),
  }),
  research: () => ({
    prospectId: null,
    type: 'industry',
    content: '',
    source: '',
    status: 'pending',
    createdAt: now(),
  }),
  outputs: () => ({
    prospectId: null,
    type: 'prospect-brief',
    version: 1,
    content: '',
    editedContent: '',
    isEdited: false,
    inputSnapshot: {},
    createdAt: now(),
  }),
  notes: () => ({
    prospectId: null,
    content: '',
    createdAt: now(),
  }),
};

/**
 * Build the CRUD interface for one table. Every table gets the same five verbs
 * so callers can reason about storage uniformly.
 */
function makeRepo(table) {
  return {
    /** All records, optionally filtered by an indexed field. */
    async list(where) {
      if (where && Object.keys(where).length) {
        return db[table].where(where).toArray();
      }
      return db[table].toArray();
    },

    /** One record by id, or undefined if it doesn't exist. */
    async get(id) {
      return db[table].get(id);
    },

    /** Insert a new record, filling in defaults. Returns the created record. */
    async create(data = {}) {
      const record = { ...defaults[table](), ...data };
      const id = await db[table].add(record);
      return { ...record, id };
    },

    /**
     * Patch an existing record. Bumps updatedAt where the table has one.
     * Returns the full updated record.
     */
    async update(id, changes = {}) {
      const patch = { ...changes };
      if ('updatedAt' in defaults[table]()) {
        patch.updatedAt = now();
      }
      await db[table].update(id, patch);
      return db[table].get(id);
    },

    /** Delete a record by id. */
    async remove(id) {
      return db[table].delete(id);
    },
  };
}

const prospects = makeRepo('prospects');
// Deleting a prospect must take its children with it — otherwise research,
// outputs, and notes are orphaned in IndexedDB with no prospect to reach them.
// We override the generic remove with a cascading one (the other tables have
// no children, so they keep the plain repo delete).
const removeProspect = prospects.remove;
prospects.remove = async (id) => {
  await Promise.all([
    db.research.where({ prospectId: id }).delete(),
    db.outputs.where({ prospectId: id }).delete(),
    db.notes.where({ prospectId: id }).delete(),
  ]);
  return removeProspect(id);
};

export const storage = {
  products: makeRepo('products'),
  prospects,
  research: makeRepo('research'),
  outputs: makeRepo('outputs'),
  notes: makeRepo('notes'),

  // Convenience for the common "everything belonging to one prospect" query.
  async prospectChildren(prospectId) {
    const [research, outputs, notes] = await Promise.all([
      db.research.where({ prospectId }).toArray(),
      db.outputs.where({ prospectId }).toArray(),
      db.notes.where({ prospectId }).toArray(),
    ]);
    return { research, outputs, notes };
  },

  // Raw handle, exposed only for debugging / migrations. Prefer the repos above.
  _db: db,
};
