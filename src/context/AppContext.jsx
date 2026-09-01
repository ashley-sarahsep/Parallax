/**
 * AppContext — global state for the app shell.
 *
 * Provides the products + prospects collections the sidebar and dashboard read,
 * plus refresh helpers so feature screens can re-sync after a create/update.
 * State is hydrated once from storage on mount. Everything flows through
 * services/storage.js, never Dexie directly.
 */
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { storage } from '../services/storage';
import { maybeSeedDemo } from '../demo/seed';
import { appReducer, initialState } from './reducers';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Reload both collections from storage. Called on mount and after any
  // create/update so the sidebar stays truthful.
  async function refresh() {
    const [products, prospects] = await Promise.all([
      storage.products.list(),
      storage.prospects.list(),
    ]);
    dispatch({ type: 'HYDRATE', products, prospects });
  }

  useEffect(() => {
    // In demo mode, populate the sample workspace before the first load so a
    // shared link shows a fully populated app; a no-op otherwise.
    (async () => {
      try {
        await maybeSeedDemo();
      } catch {
        /* seeding is best-effort; fall through to a normal (possibly empty) load */
      }
      await refresh();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      refresh,
      refreshProspects: async () => {
        const prospects = await storage.prospects.list();
        dispatch({ type: 'SET_PROSPECTS', prospects });
      },
      refreshProducts: async () => {
        const products = await storage.products.list();
        dispatch({ type: 'SET_PRODUCTS', products });
      },
    }),
    [state],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/** Access app-shell state (products, prospects, refresh helpers). */
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
