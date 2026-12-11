import type { Ref } from 'react';
import { lineTotal } from '../../cart';
import { formatPrice } from '../../format';
import type { CartLine as Line } from '../../types';
import { RemoveIcon } from '../icons/icons';
import './CartLine.css';

interface CartLineProps {
  line: Line;
  removeRef: Ref<HTMLButtonElement>;
  onRemove: (name: string) => void;
}

function CartLine({ line, removeRef, onRemove }: CartLineProps) {
  const { name, price } = line.product;

  return (
    <li className="cart-line">
      <div className="cart-line__info">
        <p className="cart-line__name">{name}</p>
        <p className="cart-line__numbers">
          <span className="cart-line__quantity">{line.quantity}x</span>
          <span className="cart-line__unit">@ {formatPrice(price)}</span>
          <span className="cart-line__total">{formatPrice(lineTotal(line))}</span>
        </p>
      </div>
      <button
        ref={removeRef}
        type="button"
        className="cart-line__remove"
        aria-label={`Remove ${name} from cart`}
        onClick={() => onRemove(name)}
      >
        <RemoveIcon />
      </button>
    </li>
  );
}

export default CartLine;
