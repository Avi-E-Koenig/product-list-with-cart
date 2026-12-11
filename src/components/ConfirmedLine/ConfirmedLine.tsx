import { lineTotal } from '../../cart';
import { formatPrice } from '../../format';
import type { CartLine } from '../../types';
import './ConfirmedLine.css';

function ConfirmedLine({ line }: { line: CartLine }) {
  const { name, price, image } = line.product;

  return (
    <li className="confirmed-line">
      <img className="confirmed-line__thumb" src={image.thumbnail} alt="" width={48} height={48} />
      <div className="confirmed-line__info">
        <p className="confirmed-line__name">{name}</p>
        <p className="confirmed-line__numbers">
          <span className="confirmed-line__quantity">{line.quantity}x</span>
          <span className="confirmed-line__unit">@ {formatPrice(price)}</span>
        </p>
      </div>
      <p className="confirmed-line__total">{formatPrice(lineTotal(line))}</p>
    </li>
  );
}

export default ConfirmedLine;
