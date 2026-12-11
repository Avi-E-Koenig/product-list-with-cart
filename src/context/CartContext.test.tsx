import { act, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import data from '../data.json';
import { CartProvider, useCart, type CartContextValue } from './CartContext';

describe('CartProvider', () => {
  it('keeps the action functions identical across cart updates', () => {
    const seen: CartContextValue[] = [];
    function Probe() {
      seen.push(useCart());
      return null;
    }
    render(
      <CartProvider>
        <Probe />
      </CartProvider>,
    );
    act(() => seen[0].add(data[0]));

    const [before, after] = [seen[0], seen.at(-1)!];
    expect(after.cart).toHaveLength(1);
    expect(after.cart).not.toBe(before.cart);
    expect(after.add).toBe(before.add);
    expect(after.clear).toBe(before.clear);
  });
});
