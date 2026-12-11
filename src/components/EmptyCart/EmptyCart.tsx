import './EmptyCart.css';

function EmptyCart() {
  return (
    <div className="empty-cart">
      <img src="./images/illustration-empty-cart.svg" alt="" width={128} height={128} />
      <p className="empty-cart__text">Your added items will appear here</p>
    </div>
  );
}

export default EmptyCart;
