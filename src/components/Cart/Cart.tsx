import { useEffect, useRef } from 'react';
import { itemCount, orderTotal } from '../../cart';
import { formatPrice } from '../../format';
import type { CartLine as Line } from '../../types';
import CartLine from '../CartLine/CartLine';
import EmptyCart from '../EmptyCart/EmptyCart';
import './Cart.css';

interface CartProps {
  cart: Line[];
  onRemove: (name: string) => void;
  onConfirm: () => void;
}

function Cart({ cart, onRemove, onConfirm }: CartProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const removeButtons = useRef(new Map<string, HTMLButtonElement>());
  // After a remove, the pressed button is gone: focus the next line's
  // remove button (or the previous one), else the cart heading.
  const focusAfterRemove = useRef<string | 'heading' | null>(null);

  useEffect(() => {
    const target = focusAfterRemove.current;
    if (target === null) return;
    focusAfterRemove.current = null;
    if (target === 'heading') headingRef.current?.focus();
    else removeButtons.current.get(target)?.focus();
  }, [cart]);

  function handleRemove(name: string) {
    const index = cart.findIndex((line) => line.product.name === name);
    const neighbour = cart[index + 1] ?? cart[index - 1];
    focusAfterRemove.current = neighbour ? neighbour.product.name : 'heading';
    onRemove(name);
  }

  return (
    <section className="cart" aria-labelledby="cart-heading">
      <h2 id="cart-heading" className="cart__heading" ref={headingRef} tabIndex={-1}>
        Your Cart ({itemCount(cart)})
      </h2>

      {cart.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <ul className="cart__lines">
            {cart.map((line) => (
              <CartLine
                key={line.product.name}
                line={line}
                onRemove={handleRemove}
                removeRef={(button) => {
                  if (button) removeButtons.current.set(line.product.name, button);
                  else removeButtons.current.delete(line.product.name);
                }}
              />
            ))}
          </ul>

          <p className="cart__total">
            Order Total <span className="cart__total-amount">{formatPrice(orderTotal(cart))}</span>
          </p>

          <p className="cart__note">
            <img src="./images/icon-carbon-neutral.svg" alt="" width={21} height={20} />
            <span>
              This is a <strong>carbon-neutral</strong> delivery
            </span>
          </p>

          <button type="button" className="primary-button" onClick={onConfirm}>
            Confirm Order
          </button>
        </>
      )}
    </section>
  );
}

export default Cart;
