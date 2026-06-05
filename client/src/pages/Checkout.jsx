import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatPrice, getPriceSummary } from "../utils/pricing";
import {
  CHECKOUT_DRAFT_STORAGE_KEY,
  LAST_ORDER_STORAGE_KEY,
  readStorage,
  writeStorage,
} from "../utils/storage";
import "./Checkout.css";

const defaultFormData = {
  name: "",
  email: "",
  phone: "",
  paymentMethod: "",
};

function Checkout() {
  // Hämtar allt från kundvagnen som behövs för sammanfattningen.
  const { cartItems, cartOriginalTotal, cartSavingsTotal, cartTotal, clearCart } =
    useCart();

  const navigate = useNavigate();

  // Laddar ett sparat utkast från localStorage så att formuläret inte nollställs vid refresh.
  const [formData, setFormData] = useState(() => {
    const storedDraft = readStorage(CHECKOUT_DRAFT_STORAGE_KEY, defaultFormData);

    // Om utkastet är trasigt eller saknas → använd default.
    if (!storedDraft || typeof storedDraft !== "object") {
      return defaultFormData;
    }

    // Slår ihop defaultvärden och sparat utkast.
    return {
      ...defaultFormData,
      ...storedDraft,
    };
  });

  // Sparar valideringsfel för att kunna visa dem under fälten.
  const [errors, setErrors] = useState({});

  // Fri frakt över 399 kr.
  const deliveryCost = cartTotal >= 399 ? 0 : 49;

  // Slutlig totalsumma.
  const finalTotal = cartTotal + deliveryCost;

  // Sparar formuläret i localStorage varje gång användaren skriver något.
  useEffect(() => {
    const hasDraftContent = Object.values(formData).some(
      (value) => value.trim() !== ""
    );

    // Om formuläret är helt tomt → rensa utkastet.
    if (!hasDraftContent) {
      writeStorage(CHECKOUT_DRAFT_STORAGE_KEY, null);
      return;
    }

    // Annars spara det som ett utkast.
    writeStorage(CHECKOUT_DRAFT_STORAGE_KEY, formData);
  }, [formData]);

  // Uppdaterar formulärfält när användaren skriver.
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  // Enkel validering av formuläret.
  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Email must contain @.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    }

    if (!formData.paymentMethod) {
      newErrors.paymentMethod = "Choose a payment method.";
    }

    return newErrors;
  }

  // När användaren skickar formuläret skapas en order.
  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    // Stoppa om det finns valideringsfel.
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Orderobjektet som skickas till backend och visas på confirmation-sidan.
    const order = {
      customer: formData,
      items: cartItems,
      originalSubtotal: cartOriginalTotal,
      subtotal: cartTotal,
      savingsTotal: cartSavingsTotal,
      deliveryCost,
      total: finalTotal,
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch("http://localhost:3001/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      });

      if (!response.ok) {
        throw new Error("Could not save order.");
      }

      const savedOrder = await response.json();

      // När ordern sparats:
      // - spara den som senaste order
      // - rensa utkastet
      // - töm kundvagnen
      writeStorage(LAST_ORDER_STORAGE_KEY, savedOrder);
      writeStorage(CHECKOUT_DRAFT_STORAGE_KEY, null);
      setFormData(defaultFormData);
      clearCart();

      // Skicka användaren till confirmation-sidan.
      navigate("/confirmation", {
        state: { order: savedOrder },
      });
    } catch (error) {
      console.error(error);
      setErrors({
        submit: "Something went wrong. Please try again.",
      });
    }
  }

  // Om kundvagnen är tom → visa tom checkout-sida.
  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <section className="empty-checkout">
          <h1>Your cart is empty</h1>
          <p>Add some plush friends before going to checkout.</p>
          <Link to="/products" className="checkout-link-button">
            Browse products
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      {/* Sidhuvud */}
      <section className="checkout-header">
        <p className="checkout-kicker">Checkout</p>
        <h1>Complete your order</h1>
        <p>Fill in your details and choose a payment method.</p>
      </section>

      <section className="checkout-layout">
        {/* Formulär för kunduppgifter */}
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Customer details</h2>

          {/* Namn */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          {/* Telefon */}
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+46..."
            />
            {errors.phone && <p className="form-error">{errors.phone}</p>}
          </div>

          {/* Betalningsmetod */}
          <div className="form-group">
            <span className="payment-label">Payment method</span>

            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Card"
                  checked={formData.paymentMethod === "Card"}
                  onChange={handleChange}
                />
                Card
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Swish"
                  checked={formData.paymentMethod === "Swish"}
                  onChange={handleChange}
                />
                Swish
              </label>
            </div>

            {errors.paymentMethod && (
              <p className="form-error">{errors.paymentMethod}</p>
            )}
          </div>

          {/* Fel vid submit */}
          {errors.submit && <p className="form-error">{errors.submit}</p>}

          <button className="place-order-button" type="submit">
            Place order
          </button>
        </form>

        {/* Orderöversikt */}
        <aside className="checkout-summary">
          <h2>Order summary</h2>

          <div className="checkout-items">
            {cartItems.map((item) => {
              const pricing = getPriceSummary(item);

              return (
                <div className="checkout-item" key={item.id}>
                  <span>
                    {item.name} x {item.quantity}
                  </span>

                  <span className="checkout-item-prices">
                    {pricing.hasDiscount && (
                      <span className="checkout-item-price-original">
                        {formatPrice(pricing.originalLinePrice)}
                      </span>
                    )}

                    <span>{formatPrice(pricing.discountedLinePrice)}</span>
                  </span>
                </div>
              );
            })}
          </div>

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
        </aside>
      </section>
    </div>
  );
}

export default Checkout;
