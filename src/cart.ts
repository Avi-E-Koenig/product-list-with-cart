import type { CartLine, Product } from './types';

// Pure cart updates: each returns a new array, so React sees the change.
// Products are matched by name: data.json has no ids and names are unique.

export function addItem(cart: CartLine[], product: Product): CartLine[] {
  if (cart.some((line) => line.product.name === product.name)) {
    return increment(cart, product.name);
  }
  return [...cart, { product, quantity: 1 }];
}

export function increment(cart: CartLine[], name: string): CartLine[] {
  return cart.map((line) =>
    line.product.name === name ? { ...line, quantity: line.quantity + 1 } : line,
  );
}

/** Going below 1 removes the line, so the card shows "Add to Cart" again. */
export function decrement(cart: CartLine[], name: string): CartLine[] {
  return cart
    .map((line) => (line.product.name === name ? { ...line, quantity: line.quantity - 1 } : line))
    .filter((line) => line.quantity > 0);
}

export function removeItem(cart: CartLine[], name: string): CartLine[] {
  return cart.filter((line) => line.product.name !== name);
}

export function quantityOf(cart: CartLine[], name: string): number {
  return cart.find((line) => line.product.name === name)?.quantity ?? 0;
}

export function itemCount(cart: CartLine[]): number {
  return cart.reduce((sum, line) => sum + line.quantity, 0);
}

export function lineTotal(line: CartLine): number {
  return line.product.price * line.quantity;
}

export function orderTotal(cart: CartLine[]): number {
  return cart.reduce((sum, line) => sum + lineTotal(line), 0);
}

export type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'increment'; name: string }
  | { type: 'decrement'; name: string }
  | { type: 'remove'; name: string }
  | { type: 'clear' };

/** useReducer version of the updates above: one place that knows every way the cart changes. */
export function cartReducer(cart: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'add':
      return addItem(cart, action.product);
    case 'increment':
      return increment(cart, action.name);
    case 'decrement':
      return decrement(cart, action.name);
    case 'remove':
      return removeItem(cart, action.name);
    case 'clear':
      return [];
  }
}

/** Status text for screen readers after an action, worded from the new cart. */
export function describeChange(cart: CartLine[], action: CartAction): string {
  if (action.type === 'clear') return 'New order started. Cart: 0 items.';
  const name = action.type === 'add' ? action.product.name : action.name;
  const quantity = quantityOf(cart, name);
  const change = quantity > 0 ? `${name}, quantity ${quantity}.` : `${name} removed.`;
  return `${change} Cart: ${itemCount(cart)} items.`;
}
