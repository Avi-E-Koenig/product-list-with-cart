// Global cart state (step 2 of the path article): Context + useReducer.
// The hook and the provider live together; exporting the hook from this
// file only costs Fast Refresh a full reload when it changes.
/* oxlint-disable react/only-export-components */
import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { cartReducer, describeChange, type CartAction } from '../cart';
import type { CartLine, Product } from '../types';

export interface CartContextValue {
  cart: CartLine[];
  /** Latest change in words, for the polite status region. */
  announcement: string;
  add: (product: Product) => void;
  increment: (name: string) => void;
  decrement: (name: string) => void;
  remove: (name: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/** Read the cart from any component under <CartProvider> (no prop drilling). */
export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside <CartProvider>');
  return value;
}

interface CartState {
  cart: CartLine[];
  announcement: string;
}

// The announcement is derived from the same action, so both change together.
function reducer(state: CartState, action: CartAction): CartState {
  const cart = cartReducer(state.cart, action);
  return { cart, announcement: describeChange(cart, action) };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { cart: [], announcement: '' });

  // The action helpers are created once: dispatch never changes, so neither do they.
  const actions = useMemo(
    () => ({
      add: (product: Product) => dispatch({ type: 'add', product }),
      increment: (name: string) => dispatch({ type: 'increment', name }),
      decrement: (name: string) => dispatch({ type: 'decrement', name }),
      remove: (name: string) => dispatch({ type: 'remove', name }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [],
  );

  // The context value is a new object only when the cart (or its announcement) changes.
  const value = useMemo<CartContextValue>(() => ({ ...state, ...actions }), [state, actions]);

  return <CartContext value={value}>{children}</CartContext>;
}
