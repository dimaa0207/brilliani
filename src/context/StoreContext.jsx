import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const StoreContext = createContext(null);

// A cart line is unique per product + size, so the same item in two sizes
// stays as two lines (audit fix F6).
const lineId = (product) => `${product.id}__${product.size || 'one'}`;

// Load any saved cart/wishlist so the basket survives a refresh (audit fix F4).
function load() {
  try {
    const raw = localStorage.getItem('brillani-store');
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return { cart: [], wishlist: [] };
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const line = lineId(action.product);
      const existing = state.cart.find((i) => i.line === line);
      const cart = existing
        ? state.cart.map((i) => (i.line === line ? { ...i, qty: i.qty + (action.product.qty || 1) } : i))
        : [...state.cart, { ...action.product, line, qty: action.product.qty || 1 }];
      return { ...state, cart };
    }
    case 'SET_QTY': {
      const cart = state.cart
        .map((i) => (i.line === action.line ? { ...i, qty: Math.max(0, action.qty) } : i))
        .filter((i) => i.qty > 0);
      return { ...state, cart };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((i) => i.line !== action.line) };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.some((i) => i.id === action.product.id);
      const wishlist = exists
        ? state.wishlist.filter((i) => i.id !== action.product.id)
        : [...state.wishlist, action.product];
      return { ...state, wishlist };
    }
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  // Save whenever cart or wishlist changes.
  useEffect(() => {
    try {
      localStorage.setItem('brillani-store', JSON.stringify({ cart: state.cart, wishlist: state.wishlist }));
    } catch (_) {}
  }, [state.cart, state.wishlist]);

  const value = useMemo(() => {
    const cartCount = state.cart.reduce((n, i) => n + i.qty, 0);
    const cartTotal = state.cart.reduce((n, i) => n + (i.salePrice || i.price) * i.qty, 0);
    return {
      ...state,
      cartCount,
      cartTotal,
      wishlistCount: state.wishlist.length,
      addToCart: (product) => dispatch({ type: 'ADD_TO_CART', product }),
      setQty: (line, qty) => dispatch({ type: 'SET_QTY', line, qty }),
      removeFromCart: (line) => dispatch({ type: 'REMOVE_FROM_CART', line }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
      toggleWishlist: (product) => dispatch({ type: 'TOGGLE_WISHLIST', product }),
      inWishlist: (id) => state.wishlist.some((i) => i.id === id),
    };
  }, [state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};

export const formatPrice = (n) => `${n.toLocaleString('uk-UA')} ₴`;
