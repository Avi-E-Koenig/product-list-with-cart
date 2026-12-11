import { useEffect, useRef, useState } from 'react';
import Cart from './components/Cart/Cart';
import OrderConfirmation from './components/OrderConfirmation/OrderConfirmation';
import ProductList from './components/ProductList/ProductList';
import { useCart } from './context/CartContext';
import data from './data.json';
import './App.css';

function App() {
  // The cart lives in CartProvider (Context + useReducer); App only owns
  // page-level UI state: whether the confirmation dialog is open.
  const { cart, clear, announcement } = useCart();
  const [confirmed, setConfirmed] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Start New Order empties the cart, so Confirm Order (where the dialog would
  // return focus) is gone: send focus to the page heading instead.
  const focusHeading = useRef(false);

  useEffect(() => {
    if (!focusHeading.current) return;
    focusHeading.current = false;
    headingRef.current?.focus();
  }, [cart]);

  function startNewOrder() {
    focusHeading.current = true;
    setConfirmed(false);
    clear();
  }

  return (
    <main className="shop">
      <ProductList products={data} headingRef={headingRef} />
      <Cart onConfirm={() => setConfirmed(true)} />
      <OrderConfirmation
        open={confirmed}
        onClose={() => setConfirmed(false)}
        onStartNew={startNewOrder}
      />
      <p className="visually-hidden" role="status">
        {announcement}
      </p>
    </main>
  );
}

export default App;
