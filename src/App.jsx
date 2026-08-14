/**
 * App — route table. Flat structure per spec §9.2: the shell wraps every screen,
 * and the prospect detail page is the hub for a single prospect's work.
 *
 * The Product setup, prospect creation, and output-generation routes render
 * Placeholder screens for now; each is replaced as its build-order step lands
 * (see CLAUDE.md — Build Order). Settings is live today.
 */
import { Routes, Route } from 'react-router-dom';
import Shell from './components/layout/Shell';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Placeholder from './pages/Placeholder';

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Dashboard />} />

        <Route
          path="product"
          element={
            <Placeholder
              title="Product setup"
              description="Describe your product once — value props, features, differentiators, honest objections, case studies, and limitations. This grounds every envisionment so outputs are specific, not generic."
              step="Build order · Step 2"
            />
          }
        />

        <Route
          path="prospect/new"
          element={
            <Placeholder
              title="New prospect"
              description="Start with a company name, industry, and contact role — everything else is optional and fills in over time. Capturing context here is itself part of the value: it pulls you into the prospect's world."
              step="Build order · Step 3"
            />
          }
        />

        <Route
          path="prospect/:id"
          element={
            <Placeholder
              title="Prospect"
              description="The hub for one prospect: their context and notes, the research you've accepted, and every generated output — envisionment, talking points, one-pager, and discovery deepeners."
              step="Build order · Steps 3–6"
            />
          }
        />

        <Route
          path="prospect/:id/envision"
          element={
            <Placeholder
              title="Envisionment"
              description="A narrative of the prospect's transformed world — written in their language, honest about the transition, specific enough that it could only be about them."
              step="Build order · Step 5"
            />
          }
        />

        <Route
          path="prospect/:id/talking-points"
          element={
            <Placeholder
              title="Demo talking points"
              description="A demo guide organized around the prospect's pain points, with branching guidance for the objections they might raise."
              step="Build order · Step 6"
            />
          }
        />

        <Route
          path="prospect/:id/one-pager"
          element={
            <Placeholder
              title="Follow-up one-pager"
              description="A shareable summary the internal champion can forward — so the value survives being re-explained to stakeholders who weren't on the call."
              step="Build order · Step 6"
            />
          }
        />

        <Route
          path="prospect/:id/deepeners"
          element={
            <Placeholder
              title="Discovery deepeners"
              description="Questions to ask next, drawn from the gaps in what you know — with why each matters and what to listen for."
              step="Build order · Step 6"
            />
          }
        />

        <Route path="settings" element={<Settings />} />

        <Route
          path="*"
          element={
            <Placeholder
              title="Not found"
              description="That page doesn't exist. It may have moved, or the link was mistyped."
            />
          }
        />
      </Route>
    </Routes>
  );
}
