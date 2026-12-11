import type { Ref } from 'react';
import type { Product } from '../../types';
import ProductCard from '../ProductCard/ProductCard';
import './ProductList.css';

interface ProductListProps {
  products: Product[];
  headingRef: Ref<HTMLHeadingElement>;
}

function ProductList({ products, headingRef }: ProductListProps) {
  return (
    <section className="product-list" aria-labelledby="products-heading">
      <h1 id="products-heading" className="product-list__heading" ref={headingRef} tabIndex={-1}>
        Desserts
      </h1>
      <ul className="product-list__grid">
        {products.map((product) => (
          <li key={product.name}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ProductList;
