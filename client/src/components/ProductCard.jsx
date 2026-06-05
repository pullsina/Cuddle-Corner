import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductMedia from "./ProductMedia";
import { formatPrice, getPriceSummary } from "../utils/pricing";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  // Hämtar alla prisvärden (rabatt, originalpris, totalpris osv.)
  // så att komponenten slipper räkna ut det själv.
  const pricing = getPriceSummary(product);

  return (
    <article className="product-card">
      {/* Hela övre delen är klickbar och leder till produktsidan */}
      <Link className="product-card-main" to={`/products/${product.id}`}>
        {/* Visar produktbilden med fallback om bilden saknas */}
        <ProductMedia
          product={product}
          imageClassName="product-image-file"
          fallbackClassName="product-image-fallback"
        />

        {/* Visar produktens kategori */}
        <p className="product-category">{product.category}</p>

        {/* Produktens namn */}
        <h3>{product.name}</h3>

        {/* Kort beskrivning av produkten */}
        <p className="product-description">{product.description}</p>
      </Link>

      <div className="product-card-bottom">
        <div className="product-card-meta">
          <div className="product-price-block">
            {/* Om produkten har rabatt visas originalpriset överstruket */}
            {pricing.hasDiscount && (
              <p className="product-price-original">
                {formatPrice(pricing.originalUnitPrice)}
              </p>
            )}

            <div className="product-price-row">
              {/* Visar priset som gäller just nu (med eller utan rabatt) */}
              <p className="product-price">
                {formatPrice(pricing.discountedUnitPrice)}
              </p>

              {/* Visar rabattbadge om produkten är rabatterad */}
              {pricing.hasDiscount && (
                <span className="product-discount-badge">
                  {pricing.discountPercent}% off
                </span>
              )}
            </div>
          </div>

          {/* Länk till produktsidan för mer detaljer */}
          <Link className="product-details-link" to={`/products/${product.id}`}>
            View details
          </Link>
        </div>

        {/* Knapp för att lägga produkten i kundvagnen */}
        <button
          className="add-to-cart-button"
          type="button"
          onClick={() => addToCart(product)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
