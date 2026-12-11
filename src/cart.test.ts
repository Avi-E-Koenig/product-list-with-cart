import { describe, expect, it } from 'vitest';
import {
  addItem,
  cartReducer,
  decrement,
  describeChange,
  increment,
  itemCount,
  orderTotal,
  quantityOf,
  removeItem,
} from './cart';
import data from './data.json';
import { formatPrice } from './format';

const [waffle, creme, macaron] = data;

describe('cart', () => {
  it('adds a product once, then increments it', () => {
    let cart = addItem([], waffle);
    cart = addItem(cart, waffle);
    expect(cart).toHaveLength(1);
    expect(quantityOf(cart, waffle.name)).toBe(2);
  });

  it('keeps lines in the order they were added', () => {
    const cart = addItem(addItem([], creme), waffle);
    expect(cart.map((line) => line.product.name)).toEqual([creme.name, waffle.name]);
  });

  it('removes a line when its quantity drops below 1', () => {
    const cart = decrement(addItem([], waffle), waffle.name);
    expect(cart).toEqual([]);
    expect(quantityOf(cart, waffle.name)).toBe(0);
  });

  it('removes a whole line regardless of quantity', () => {
    const cart = increment(addItem(addItem([], waffle), macaron), waffle.name);
    expect(removeItem(cart, waffle.name).map((line) => line.product.name)).toEqual([macaron.name]);
  });

  it('does not change the previous cart (immutable updates)', () => {
    const before = addItem([], waffle);
    increment(before, waffle.name);
    expect(quantityOf(before, waffle.name)).toBe(1);
  });

  it('derives the item count and order total', () => {
    // the design's cart: 1 Tiramisu, 4 Crème Brûlée, 2 Panna Cotta = 7 items, $46.50
    const tiramisu = data.find((p) => p.name === 'Classic Tiramisu')!;
    const pannaCotta = data.find((p) => p.name === 'Vanilla Panna Cotta')!;
    let cart = addItem([], tiramisu);
    for (let i = 0; i < 4; i++) cart = addItem(cart, creme);
    cart = addItem(addItem(cart, pannaCotta), pannaCotta);
    expect(itemCount(cart)).toBe(7);
    expect(formatPrice(orderTotal(cart))).toBe('$46.50');
  });
});

describe('cartReducer', () => {
  it('routes each action to the matching update', () => {
    let cart = cartReducer([], { type: 'add', product: waffle });
    cart = cartReducer(cart, { type: 'increment', name: waffle.name });
    expect(quantityOf(cart, waffle.name)).toBe(2);
    cart = cartReducer(cart, { type: 'decrement', name: waffle.name });
    expect(quantityOf(cart, waffle.name)).toBe(1);
    cart = cartReducer(cartReducer(cart, { type: 'add', product: macaron }), {
      type: 'remove',
      name: waffle.name,
    });
    expect(cart.map((line) => line.product.name)).toEqual([macaron.name]);
    expect(cartReducer(cart, { type: 'clear' })).toEqual([]);
  });

  it('describes the change for the status region', () => {
    const cart = cartReducer([], { type: 'add', product: waffle });
    expect(describeChange(cart, { type: 'add', product: waffle })).toBe(
      'Waffle with Berries, quantity 1. Cart: 1 items.',
    );
    expect(describeChange([], { type: 'remove', name: waffle.name })).toBe(
      'Waffle with Berries removed. Cart: 0 items.',
    );
  });
});
