import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./CartToast.css";

// Denna komponent visar en toast-notifikation när en produkt läggs till i kundvagnen. 
// Den använder kontexten för att hämta information om den senaste produkten som lades 
// till och för att kunna stänga toasten.
function CartToast() {
  const { cartToast, dismissCartToast } = useCart();

  useEffect(() => {
    if (!cartToast) {
      return undefined;
    }

    // Toasten stängs själv efter en stund, så användaren får feedback utan att flödet stoppas.
    const timeoutId = window.setTimeout(() => {
      dismissCartToast();
    }, 4000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [cartToast, dismissCartToast]);

  if (!cartToast) {
    return null;
  }

  return (
    <div className="cart-toast" role="status" aria-live="polite" aria-atomic="true">
      <div className="cart-toast-copy">
        <p className="cart-toast-kicker">Added to cart</p>
        <p className="cart-toast-product">{cartToast.productName}</p>
      </div>

      <div className="cart-toast-actions">
        <Link to="/cart" className="cart-toast-link" onClick={dismissCartToast}>
          View cart
        </Link>

        <button
          type="button"
          className="cart-toast-close"
          onClick={dismissCartToast}
          aria-label="Close cart notification"
        >
          &times;
        </button>
      </div>
    </div>
  );
}

export default CartToast;
