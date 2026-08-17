/**
 * Welcome — the always-reachable quick-start page (sidebar → Quick start).
 * Thin wrapper around the shared QuickStart checklist.
 */
import QuickStart from '../components/QuickStart';

export default function Welcome() {
  return (
    <div className="mx-auto max-w-3xl px-8 py-10">
      <QuickStart />
    </div>
  );
}
