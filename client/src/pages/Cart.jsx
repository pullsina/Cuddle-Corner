import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductMedia from "../components/ProductMedia";
import { formatPrice, getPriceSummary } from "../utils/pricing";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    cartOriginalTotal,
    cartSavingsTotal,
    cartTotal,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();
  const deliveryCost = cartTotal >= 399 ? 0 : 49;
  const finalTotal = cartTotal + deliveryCost;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <section className="empty-cart">
          <h1>Your cart is empty</h1>
          <p>Looks like you have not added any plush friends yet.</p>
          <Link to="/products" className="cart-link-button">
            Browse products
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <section className="cart-header">
        <p className="cart-kicker">Your order</p>
        <h1>Your cart</h1>
        <p>Review your cuddly friends before checkout.</p>
      </section>

      <section className="cart-layout">
        <div className="cart-items">
          {cartItems.map((item) => {
            const pricing = getPriceSummary(item);

            return (
              <article className="cart-item" key={item.id}>
                <Link
                  to={`/products/${item.id}`}
                  className="cart-item-image-link"
                  aria-label={`View ${item.name}`}
                >
                  <ProductMedia
                    product={item}
                    className="cart-item-image"
                    imageClassName="cart-item-image-file"
                    fallbackClassName="cart-item-image-fallback"
                  />
                </Link>

                <div className="cart-item-info">
                  <p className="cart-item-category">{item.category}</p>
                  <h2>
                    <Link
                      to={`/products/${item.id}`}
                      className="cart-item-name-link"
                    >
                      {item.name}
                    </Link>
                  </h2>

                  <div className="cart-item-price-stack">
                    {pricing.hasDiscount && (
                      <span className="cart-item-price-original">
                        {formatPrice(pricing.originalUnitPrice)}
                      </span>
                    )}

                    <span className="cart-item-price-current">
                      {formatPrice(pricing.discountedUnitPrice)}
                    </span>
                  </div>
                </div>

                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>

                <p className="cart-item-total">
                  {pricing.hasDiscount && (
                    <span className="cart-item-total-original">
                      {formatPrice(pricing.originalLinePrice)}
                    </span>
                  )}
                  <span>{formatPrice(pricing.discountedLinePrice)}</span>
                </p>

                <button
                  className="remove-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </article>
            );
          })}
        </div>

        <aside className="cart-summary">
          <h2>Order summary</h2>

          <div className="summary-row">
            <span>Items</span>
            <span>{formatPrice(cartOriginalTotal)}</span>
          </div>

          {cartSavingsTotal > 0 && (
            <div className="summary-row summary-savings">
              <span>Birthday discount</span>
              <span>{formatPrice(-cartSavingsTotal)}</span>
            </div>
          )}

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>{deliveryCost === 0 ? "Free" : formatPrice(deliveryCost)}</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>{formatPrice(finalTotal)}</span>
          </div>

          <Link to="/checkout" className="checkout-button">
            Go to checkout
          </Link>
        </aside>
      </section>
    </div>
  );
}

export default Cart;
