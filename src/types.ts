import data from './data.json';

/** One dessert as it comes from data.json. */
export type Product = (typeof data)[number];

/** A product in the cart; totals are derived, never stored. */
export interface CartLine {
  product: Product;
  quantity: number;
}
