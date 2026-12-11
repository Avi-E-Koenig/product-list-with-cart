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

  // Action helpers are stable (dispatch never changes); only state updates the value.
  const value = useMemo<CartContextValue>(
    () => ({
      ...state,
      add: (product) => dispatch({ type: 'add', product }),
      increment: (name) => dispatch({ type: 'increment', name }),
      decrement: (name) => dispatch({ type: 'decrement', name }),
      remove: (name) => dispatch({ type: 'remove', name }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [state],
  );

  return <CartContext value={value}>{children}</CartContext>;
}
