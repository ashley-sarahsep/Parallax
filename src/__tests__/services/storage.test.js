import { describe, it, expect } from 'vitest';
import { storage } from '../../services/storage';

describe('storage — products', () => {
  it('creates a product with defaults, an id, and timestamps', async () => {
    const p = await storage.products.create({ name: 'ClearSpend' });
    expect(p.id).toBeDefined();
    expect(p.name).toBe('ClearSpend');
    expect(p.tone).toBe('professional');
    expect(p.frameworks).toEqual({ qualification: '', discovery: '', messaging: '' });
    expect(p.createdAt).toBeTruthy();
    const fetched = await storage.products.get(p.id);
    expect(fetched.name).toBe('ClearSpend');
  });
});

describe('storage — prospects', () => {
  it('creates a prospect linked to a product and preserves fields', async () => {
    const prod = await storage.products.create({ name: 'X' });
    const p = await storage.prospects.create({
      productId: prod.id,
      companyName: 'Acme',
      pipelineStage: 'discovery',
    });
    expect(p.productId).toBe(prod.id);
    expect(p.companyName).toBe('Acme');
    expect(p.website).toBe('');
  });

  it('updates only changed fields and bumps updatedAt', async () => {
    const p = await storage.prospects.create({ companyName: 'Acme', industry: 'Logistics' });
    const before = p.updatedAt;
    await new Promise((r) => setTimeout(r, 5));
    const updated = await storage.prospects.update(p.id, { pipelineStage: 'demo' });
    expect(updated.pipelineStage).toBe('demo');
    expect(updated.industry).toBe('Logistics'); // untouched
    expect(updated.updatedAt).not.toBe(before);
  });

  it('lists prospects filtered by pipelineStage', async () => {
    await storage.prospects.create({ companyName: 'A', pipelineStage: 'demo' });
    await storage.prospects.create({ companyName: 'B', pipelineStage: 'research' });
    await storage.prospects.create({ companyName: 'C', pipelineStage: 'demo' });
    const demos = await storage.prospects.list({ pipelineStage: 'demo' });
    expect(demos.map((p) => p.companyName).sort()).toEqual(['A', 'C']);
  });

  it('cascade-deletes a prospect and its research / outputs / notes', async () => {
    const p = await storage.prospects.create({ companyName: 'Acme' });
    await storage.research.create({ prospectId: p.id, type: 'industry' });
    await storage.outputs.create({ prospectId: p.id, type: 'prospect-brief' });
    await storage.notes.create({ prospectId: p.id, content: 'note' });

    await storage.prospects.remove(p.id);

    expect(await storage.prospects.get(p.id)).toBeUndefined();
    const children = await storage.prospectChildren(p.id);
    expect(children.research).toHaveLength(0);
    expect(children.outputs).toHaveLength(0);
    expect(children.notes).toHaveLength(0);
  });

  it('does not delete another prospect’s children on cascade', async () => {
    const keep = await storage.prospects.create({ companyName: 'Keep' });
    const drop = await storage.prospects.create({ companyName: 'Drop' });
    await storage.outputs.create({ prospectId: keep.id, type: 'prospect-brief' });
    await storage.outputs.create({ prospectId: drop.id, type: 'prospect-brief' });

    await storage.prospects.remove(drop.id);

    const keepChildren = await storage.prospectChildren(keep.id);
    expect(keepChildren.outputs).toHaveLength(1);
  });
});

describe('storage — outputs versioning & research status', () => {
  it('stores multiple output versions for the same prospect+type', async () => {
    const p = await storage.prospects.create({ companyName: 'Acme' });
    await storage.outputs.create({ prospectId: p.id, type: 'prospect-brief', version: 1 });
    await storage.outputs.create({ prospectId: p.id, type: 'prospect-brief', version: 2 });
    const all = await storage.outputs.list({ prospectId: p.id });
    expect(all.map((o) => o.version).sort()).toEqual([1, 2]);
  });

  it('persists a research finding’s status', async () => {
    const p = await storage.prospects.create({ companyName: 'Acme' });
    const r = await storage.research.create({ prospectId: p.id, status: 'accepted' });
    expect((await storage.research.get(r.id)).status).toBe('accepted');
  });
});
