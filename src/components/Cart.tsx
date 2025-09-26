import { useState } from 'react';
import { useProductCtx } from '../context/product-ctx';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    applyDiscount,
    getTotalAmount,
    getDiscountedTotal,
    discountApplied,
  } = useProductCtx();
  const [discountCode, setDiscountCode] = useState('');

  const handleApplyDiscount = () => {
    applyDiscount(discountCode);
  };

  const totalAmount = getTotalAmount();
  const discountedTotal = getDiscountedTotal();

  if (cartItems.length === 0) return null;

  return (
    <div className="cart">
      <h2>Cart</h2>
      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.key} className="cart-item">
            <span className="item-name">{item.name}</span>
            <span className="item-quantity">Qty: {item.qty}</span>
            <span className="item-price">${item.price * item.qty}</span>
            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.key)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="discount-section">
        <div className="discount-input">
          <input
            type="text"
            placeholder="Enter discount code"
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
          />
          <button onClick={handleApplyDiscount}>Apply</button>
        </div>
        {discountApplied && (
          <p className="discount-success">Discount applied! 10% off</p>
        )}
      </div>

      <div className="cart-total">
        <div className="total-line">
          <span>Subtotal:</span>
          <span>${totalAmount}</span>
        </div>
        {discountApplied && (
          <div className="total-line discount">
            <span>Discount (10%):</span>
            <span>-${(totalAmount * 0.1).toFixed(2)}</span>
          </div>
        )}
        <div className="total-line final-total">
          <span>Total:</span>
          <span>${discountedTotal.toFixed(2)}</span>
        </div>
      </div>

      <button className="clear-cart-btn" onClick={() => removeFromCart('')}>
        Clear Cart
      </button>
    </div>
  );
};

export default Cart;
