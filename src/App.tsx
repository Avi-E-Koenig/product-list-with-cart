import { useRef, useState } from 'react';
import { addItem, decrement, increment, itemCount, quantityOf, removeItem } from './cart';
import Cart from './components/Cart/Cart';
import ProductList from './components/ProductList/ProductList';
import data from './data.json';
import type { CartLine, Product } from './types';
import './App.css';

function App() {
  // Step 1 of the path article: plain component state, passed down as props.
  const [cart, setCart] = useState<CartLine[]>([]);
  const [announcement, setAnnouncement] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);

  /** Update the cart and tell screen reader users what changed. */
  function update(next: CartLine[], name: string) {
    setCart(next);
    const quantity = quantityOf(next, name);
    const change = quantity > 0 ? `${name}, quantity ${quantity}.` : `${name} removed.`;
    setAnnouncement(`${change} Cart: ${itemCount(next)} items.`);
  }

  return (
    <main className="shop">
      <ProductList
        products={data}
        cart={cart}
        headingRef={headingRef}
        onAdd={(product: Product) => update(addItem(cart, product), product.name)}
        onIncrement={(name) => update(increment(cart, name), name)}
        onDecrement={(name) => update(decrement(cart, name), name)}
      />
      <Cart
        cart={cart}
        onRemove={(name) => update(removeItem(cart, name), name)}
        onConfirm={() => {}}
      />
      <p className="visually-hidden" role="status">
        {announcement}
      </p>
    </main>
  );
}

export default App;
