/**
 * Shell — the app frame: fixed sidebar + scrollable main content area.
 * Routed screens render into the <Outlet />. Kept deliberately plain so the
 * content (context and generated outputs) is the focus, not the chrome.
 */
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Shell() {
  return (
    <div className="flex h-full">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
