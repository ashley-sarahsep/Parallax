// Component smoke tests — every major screen renders without crashing, in the
// states that matter (empty workspace, forms, not-found). These run in jsdom.
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../../App';
import { AppProvider } from '../../context/AppContext';
import { storage } from '../../services/storage';

function renderApp(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppProvider>
        <App />
      </AppProvider>
    </MemoryRouter>,
  );
}

describe('screen smoke tests', () => {
  it('empty dashboard leads with the quick-start guide', async () => {
    renderApp('/');
    expect(await screen.findByText(/Get set up/i)).toBeInTheDocument();
  });

  it('quick-start page renders', async () => {
    renderApp('/welcome');
    expect(await screen.findByText(/Get set up/i)).toBeInTheDocument();
  });

  it('product setup renders with the sales-framework picker', async () => {
    renderApp('/product');
    // Title also appears as a sidebar link, so target the page heading.
    expect(await screen.findByRole('heading', { name: 'Product setup', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('How your team sells')).toBeInTheDocument();
    // MEDDPICC is one of the qualification options.
    expect(screen.getByRole('option', { name: 'MEDDPICC' })).toBeInTheDocument();
  });

  it('new prospect form renders', async () => {
    renderApp('/prospect/new');
    expect(await screen.findByRole('heading', { name: 'New prospect', level: 1 })).toBeInTheDocument();
  });

  it('import page renders with the upload affordance', async () => {
    renderApp('/prospect/import');
    expect(await screen.findByRole('heading', { name: 'Import prospects', level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/CSV, TSV, or XLSX/i)).toBeInTheDocument();
  });

  it('settings page renders the provider + key section', async () => {
    renderApp('/settings');
    expect(await screen.findByRole('heading', { name: 'Settings', level: 1 })).toBeInTheDocument();
    expect(screen.getByText('AI provider')).toBeInTheDocument();
    // Provider picker offers the cheaper alternatives, not just Anthropic.
    expect(screen.getByRole('option', { name: /DeepSeek/ })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /Kimi/ })).toBeInTheDocument();
  });

  it('an unknown route shows a useful not-found message', async () => {
    renderApp('/does/not/exist');
    expect(await screen.findByText(/doesn't exist/i)).toBeInTheDocument();
  });

  it('a nonexistent prospect id shows a graceful message, not a crash', async () => {
    renderApp('/prospect/99999');
    expect(await screen.findByText(/no longer exists/i)).toBeInTheDocument();
  });
});

describe('output pages', () => {
  it('talking points page offers a "Generate demo script" link', async () => {
    const p = await storage.prospects.create({ companyName: 'Lakeside' });
    renderApp(`/prospect/${p.id}/talking-points`);
    expect(await screen.findByText(/Generate demo script/i)).toBeInTheDocument();
  });

  it('prospect brief page nudges the rep to run research when none is accepted', async () => {
    const p = await storage.prospects.create({ companyName: 'Lakeside' });
    renderApp(`/prospect/${p.id}/brief`);
    expect(await screen.findByRole('link', { name: /Run research/i })).toBeInTheDocument();
  });

  it('prospect brief page confirms accepted research is feeding the output', async () => {
    const p = await storage.prospects.create({
      companyName: 'Lakeside',
      researchAccepted: { a: { id: 'a', title: 'x', summary: 'y' } },
    });
    renderApp(`/prospect/${p.id}/brief`);
    expect(await screen.findByText(/accepted research finding/i)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Run research/i })).not.toBeInTheDocument();
  });

  it('demo script page gates until talking points exist', async () => {
    const p = await storage.prospects.create({ companyName: 'Lakeside' });
    renderApp(`/prospect/${p.id}/script`);
    // The gate links to the talking-points page to create them first.
    expect(await screen.findByRole('link', { name: 'talking points' })).toBeInTheDocument();
  });
});

describe('dashboard with data', () => {
  it('shows a seeded prospect and its stage badge', async () => {
    await storage.prospects.create({ companyName: 'Helios Health', pipelineStage: 'discovery' });
    renderApp('/');
    // Appears in the main grid (and sidebar) once hydrated.
    expect(await screen.findAllByText('Helios Health')).not.toHaveLength(0);
    // The stage badge renders its label.
    expect(screen.getAllByText('Discovery').length).toBeGreaterThan(0);
  });
});
