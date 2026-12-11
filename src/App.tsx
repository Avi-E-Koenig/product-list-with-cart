import { useRef, useState } from 'react';
import Cart from './components/Cart/Cart';
import OrderConfirmation from './components/OrderConfirmation/OrderConfirmation';
import ProductList from './components/ProductList/ProductList';
import { useCart } from './context/CartContext';
import data from './data.json';
import './App.css';

function App() {
  // The cart lives in CartProvider (Context + useReducer); App only owns
  // page-level UI state: whether the confirmation dialog is open.
  const { clear, announcement } = useCart();
  const [confirmed, setConfirmed] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Runs after OrderConfirmation has closed the dialog. Emptying the cart
  // removes Confirm Order (where the dialog returns focus), so focus goes
  // to the page heading, which is always there.
  function startNewOrder() {
    setConfirmed(false);
    clear();
    headingRef.current?.focus();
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
