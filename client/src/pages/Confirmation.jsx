import { Link, useLocation } from "react-router-dom";
import { formatPrice, getPriceSummary } from "../utils/pricing";
import { LAST_ORDER_STORAGE_KEY, readStorage } from "../utils/storage";
import "./Confirmation.css";

function Confirmation() {
  const location = useLocation();

  // Jag läser först ordern från router state (när man kommer direkt från checkout),
  // men om användaren refreshar sidan finns state inte kvar.
  // Därför använder jag localStorage som backup.
  const order = location.state?.order ?? readStorage(LAST_ORDER_STORAGE_KEY, null);

  // Om ingen order hittas visas ett felmeddelande.
  if (!order) {
    return (
      <div className="confirmation-page">
        <section className="confirmation-card">
          <h1>No order found</h1>
          <p>
            We could not find an order to show. Please go back to the shop and
            place an order.
          </p>
          <Link to="/products" className="confirmation-button">
            Back to products
          </Link>
        </section>
      </div>
    );
  }

  // Äldre sparade ordrar kan sakna rabattfält eftersom logiken uppdaterats.
  // Därför räknar jag om originalpris och rabatt om de saknas.
  const orderOriginalSubtotal =
    order.originalSubtotal ??
    order.items.reduce(
      (total, item) => total + getPriceSummary(item).originalLinePrice,
      0
    );

  const orderSavingsTotal =
    order.savingsTotal ?? Math.max(0, orderOriginalSubtotal - order.subtotal);

  return (
    <div className="confirmation-page">
      <section className="confirmation-card">
        <p className="confirmation-kicker">Order confirmed</p>

        <h1>Thank you for your order!</h1>

        <p className="confirmation-message">
          Your cuddly friends are getting ready for their new home.
        </p>

        {/* Kunduppgifter */}
        <div className="confirmation-details">
          <h2>Customer details</h2>
          <p>
            <strong>Name:</strong> {order.customer.name}
          </p>
          <p>
            <strong>Email:</strong> {order.customer.email}
          </p>
          <p>
            <strong>Phone:</strong> {order.customer.phone}
          </p>
          <p>
            <strong>Payment:</strong> {order.customer.paymentMethod}
          </p>
        </div>

        {/* Orderöversikt */}
        <div className="confirmation-details">
          <h2>Order summary</h2>

          <div className="confirmation-items">
            {order.items.map((item) => {
              const pricing = getPriceSummary(item);

              return (
                <div className="confirmation-item" key={item.id}>
                  <span>
                    {item.name} x {item.quantity}
                  </span>

                  <span className="confirmation-item-prices">
                    {/* Visa originalpris om produkten hade rabatt */}
                    {pricing.hasDiscount && (
                      <span className="confirmation-item-price-original">
                        {formatPrice(pricing.originalLinePrice)}
                      </span>
                    )}

                    {/* Visa pris efter rabatt */}
                    <span>{formatPrice(pricing.discountedLinePrice)}</span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="confirmation-row">
            <span>Items</span>
            <span>{formatPrice(orderOriginalSubtotal)}</span>
          </div>

          {/* Visa rabatt om det finns någon */}
          {orderSavingsTotal > 0 && (
            <div className="confirmation-row confirmation-savings">
              <span>Birthday discount</span>
              <span>{formatPrice(-orderSavingsTotal)}</span>
            </div>
          )}

          <div className="confirmation-row">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>

          <div className="confirmation-row">
            <span>Delivery</span>
            <span>
              {order.deliveryCost === 0 ? "Free" : formatPrice(order.deliveryCost)}
            </span>
          </div>

          <div className="confirmation-total">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>

        {/* Länk tillbaka till shoppen */}
        <Link to="/products" className="confirmation-button">
          Back to shop
        </Link>
      </section>
    </div>
  );
}

export default Confirmation;
