import { createContext, useContext, useMemo, useReducer } from 'react';

const StoreContext = createContext(null);

const initialState = { cart: [], wishlist: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find((i) => i.id === action.product.id);
      const cart = existing
        ? state.cart.map((i) => (i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state.cart, { ...action.product, qty: 1 }];
      return { ...state, cart };
    }
    case 'SET_QTY': {
      const cart = state.cart
        .map((i) => (i.id === action.id ? { ...i, qty: Math.max(0, action.qty) } : i))
        .filter((i) => i.qty > 0);
      return { ...state, cart };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((i) => i.id !== action.id) };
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
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(() => {
    const cartCount = state.cart.reduce((n, i) => n + i.qty, 0);
    const cartTotal = state.cart.reduce((n, i) => n + (i.salePrice || i.price) * i.qty, 0);
    return {
      ...state,
      cartCount,
      cartTotal,
      wishlistCount: state.wishlist.length,
      addToCart: (product) => dispatch({ type: 'ADD_TO_CART', product }),
      setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
      removeFromCart: (id) => dispatch({ type: 'REMOVE_FROM_CART', id }),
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
