import { useEffect, useRef } from 'react';
import { formatPrice } from '../../format';
import type { Product } from '../../types';
import { DecrementIcon, IncrementIcon } from '../icons/icons';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: (product: Product) => void;
  onIncrement: (name: string) => void;
  onDecrement: (name: string) => void;
}

function ProductCard({ product, quantity, onAdd, onIncrement, onDecrement }: ProductCardProps) {
  const { name, category, price, image } = product;
  const inCart = quantity > 0;

  // "Add to Cart" and the stepper swap places, so the button the user just
  // pressed unmounts. Remember where focus should land after the swap.
  const focusAfterSwap = useRef<'stepper' | 'add' | null>(null);
  const addRef = useRef<HTMLButtonElement>(null);
  const incrementRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (focusAfterSwap.current === 'stepper') incrementRef.current?.focus();
    if (focusAfterSwap.current === 'add') addRef.current?.focus();
    focusAfterSwap.current = null;
  }, [inCart]);

  function handleAdd() {
    focusAfterSwap.current = 'stepper';
    onAdd(product);
  }

  function handleDecrement() {
    if (quantity === 1) focusAfterSwap.current = 'add';
    onDecrement(name);
  }

  return (
    <article className={inCart ? 'product-card product-card--selected' : 'product-card'}>
      <div className="product-card__media">
        <picture>
          <source media="(min-width: 64em)" srcSet={image.desktop} width={502} height={480} />
          <source media="(min-width: 40em)" srcSet={image.tablet} width={427} height={424} />
          <img className="product-card__image" src={image.mobile} alt="" width={654} height={424} />
        </picture>

        {inCart ? (
          <div className="stepper" role="group" aria-label={`Quantity of ${name}`}>
            <button
              type="button"
              className="stepper__button"
              aria-label={`Decrease quantity of ${name}`}
              onClick={handleDecrement}
            >
              <DecrementIcon />
            </button>
            <span className="stepper__value">{quantity}</span>
            <button
              ref={incrementRef}
              type="button"
              className="stepper__button"
              aria-label={`Increase quantity of ${name}`}
              onClick={() => onIncrement(name)}
            >
              <IncrementIcon />
            </button>
          </div>
        ) : (
          <button ref={addRef} type="button" className="add-button" onClick={handleAdd}>
            <img src="./images/icon-add-to-cart.svg" alt="" width={21} height={20} />
            Add to Cart<span className="visually-hidden">: {name}</span>
          </button>
        )}
      </div>

      <div className="product-card__info">
        <p className="product-card__category">{category}</p>
        <h3 className="product-card__name">{name}</h3>
        <p className="product-card__price">{formatPrice(price)}</p>
      </div>
    </article>
  );
}

export default ProductCard;
