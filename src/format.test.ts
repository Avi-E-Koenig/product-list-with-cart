import { describe, expect, it } from 'vitest';
import { formatPrice } from './format';

describe('formatPrice', () => {
  it('always shows two decimals with a dollar sign', () => {
    expect(formatPrice(6.5)).toBe('$6.50');
    expect(formatPrice(4)).toBe('$4.00');
    expect(formatPrice(46.5)).toBe('$46.50');
  });
});
