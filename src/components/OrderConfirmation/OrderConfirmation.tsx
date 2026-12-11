import { useEffect, useRef } from 'react';
import { orderTotal } from '../../cart';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../format';
import ConfirmedLine from '../ConfirmedLine/ConfirmedLine';
import './OrderConfirmation.css';

interface OrderConfirmationProps {
  open: boolean;
  onClose: () => void;
  onStartNew: () => void;
}

/**
 * Native <dialog> opened with showModal(): the browser traps focus, makes the
 * page behind inert, closes on Esc and returns focus to Confirm Order.
 */
function OrderConfirmation({ open, onClose, onStartNew }: OrderConfirmationProps) {
  const { cart } = useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Start reading at the title rather than on the button at the end
      headingRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Close first, so the page is no longer inert when App moves focus to it
  function handleStartNew() {
    dialogRef.current?.close();
    onStartNew();
  }

  return (
    <dialog
      ref={dialogRef}
      className="order-confirmation"
      aria-labelledby="order-heading"
      onClose={onClose}
    >
      <img src="./images/icon-order-confirmed.svg" alt="" width={48} height={48} />
      <div className="order-confirmation__titles">
        <h2
          id="order-heading"
          className="order-confirmation__heading"
          ref={headingRef}
          tabIndex={-1}
        >
          Order Confirmed
        </h2>
        <p className="order-confirmation__subtitle">We hope you enjoy your food!</p>
      </div>

      <div className="order-confirmation__summary">
        <ul>
          {cart.map((line) => (
            <ConfirmedLine key={line.product.name} line={line} />
          ))}
        </ul>
        <p className="order-confirmation__total">
          Order Total{' '}
          <span className="order-confirmation__amount">{formatPrice(orderTotal(cart))}</span>
        </p>
      </div>

      <button type="button" className="primary-button" onClick={handleStartNew}>
        Start New Order
      </button>
    </dialog>
  );
}

export default OrderConfirmation;
