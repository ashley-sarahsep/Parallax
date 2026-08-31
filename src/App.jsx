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
import Welcome from './pages/Welcome';
import Settings from './pages/Settings';
import ProductSetup from './pages/ProductSetup';
import ProspectNew from './pages/ProspectNew';
import ProspectImport from './pages/ProspectImport';
import ProspectDetail from './pages/ProspectDetail';
import Envisionment from './pages/Envisionment';
import TalkingPoints from './pages/TalkingPoints';
import Script from './pages/Script';
import OnePager from './pages/OnePager';
import Deepeners from './pages/Deepeners';
import Placeholder from './pages/Placeholder';

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Dashboard />} />
        <Route path="welcome" element={<Welcome />} />

        <Route path="product" element={<ProductSetup />} />

        <Route path="prospect/new" element={<ProspectNew />} />
        <Route path="prospect/import" element={<ProspectImport />} />

        <Route path="prospect/:id" element={<ProspectDetail />} />

        <Route path="prospect/:id/envision" element={<Envisionment />} />
        <Route path="prospect/:id/talking-points" element={<TalkingPoints />} />
        <Route path="prospect/:id/script" element={<Script />} />
        <Route path="prospect/:id/one-pager" element={<OnePager />} />
        <Route path="prospect/:id/deepeners" element={<Deepeners />} />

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
