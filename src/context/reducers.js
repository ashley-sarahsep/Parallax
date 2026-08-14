/**
 * App-level reducer. Deliberately small: React Context + useReducer is enough
 * for Envision's state shape (spec §9.1), so there's no Redux. This holds the
 * lightweight collections the shell needs (products + prospects for the
 * sidebar) and a hydration flag. Per-record editing state lives in the feature
 * hooks, not here.
 */
export const initialState = {
  hydrated: false, // false until the first load from storage completes
  products: [],
  prospects: [],
};

export function appReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return {
        ...state,
        hydrated: true,
        products: action.products,
        prospects: action.prospects,
      };

    case 'SET_PROSPECTS':
      return { ...state, prospects: action.prospects };

    case 'SET_PRODUCTS':
      return { ...state, products: action.products };

    default:
      return state;
  }
}
