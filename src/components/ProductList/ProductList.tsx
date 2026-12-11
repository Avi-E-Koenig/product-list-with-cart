import type { Ref } from 'react';
import { quantityOf } from '../../cart';
import type { CartLine, Product } from '../../types';
import ProductCard from '../ProductCard/ProductCard';
import './ProductList.css';

interface ProductListProps {
  products: Product[];
  cart: CartLine[];
  headingRef: Ref<HTMLHeadingElement>;
  onAdd: (product: Product) => void;
  onIncrement: (name: string) => void;
  onDecrement: (name: string) => void;
}

function ProductList({ products, cart, headingRef, ...handlers }: ProductListProps) {
  return (
    <section className="product-list" aria-labelledby="products-heading">
      <h1 id="products-heading" className="product-list__heading" ref={headingRef} tabIndex={-1}>
        Desserts
      </h1>
      <ul className="product-list__grid">
        {products.map((product) => (
          <li key={product.name}>
            <ProductCard
              product={product}
              quantity={quantityOf(cart, product.name)}
              {...handlers}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ProductList;
