import { useRef, useState } from 'react';
import { addItem, decrement, increment } from './cart';
import ProductList from './components/ProductList/ProductList';
import data from './data.json';
import type { CartLine, Product } from './types';
import './App.css';

function App() {
  // Step 1 of the path article: plain component state, passed down as props.
  const [cart, setCart] = useState<CartLine[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);

  return (
    <main className="shop">
      <ProductList
        products={data}
        cart={cart}
        headingRef={headingRef}
        onAdd={(product: Product) => setCart(addItem(cart, product))}
        onIncrement={(name) => setCart(increment(cart, name))}
        onDecrement={(name) => setCart(decrement(cart, name))}
      />
    </main>
  );
}

export default App;
