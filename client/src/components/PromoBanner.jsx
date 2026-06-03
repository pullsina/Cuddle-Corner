import { Link } from "react-router-dom";
import yellowHeartIcon from "../assets/icons/yellow-heart-icon.svg";
import "./PromoBanner.css";

function PromoBanner() {
  return (
    <section className="promo-banner">
      <img
        src={yellowHeartIcon}
        alt=""
        aria-hidden="true"
        className="promo-heart promo-heart-left"
      />
      <img
        src={yellowHeartIcon}
        alt=""
        aria-hidden="true"
        className="promo-heart promo-heart-top-right"
      />
      <img
        src={yellowHeartIcon}
        alt=""
        aria-hidden="true"
        className="promo-heart promo-heart-bottom-right"
      />

      <div className="promo-path" aria-hidden="true">
         <img
          src="/images/footoffer/dashed-line.svg"
          alt=""
        />
      </div>

      <div className="promo-cloud-cluster" aria-hidden="true">
        <img
          src="/images/footoffer/blue-plush-cloud.webp"
          alt=""
          className="promo-cloud-image"
        />
        <img
          src="/images/footoffer/yellow-plush-star.webp"
          alt=""
          className="promo-star-image"
        />
      </div>

      <div className="promo-content">
        <h2>Make every birthday softer</h2>
        <p>
          Choose a plush friend, add a gift note and create a memory that last
          longer than the cake
        </p>
      </div>

      <Link className="promo-button" to="/products?search=gift">
        Explore birthday gifts
      </Link>

      <img
        src="/images/footoffer/gift-box.webp"
        alt=""
        aria-hidden="true"
        className="promo-gift-image"
      />
    </section>
  );
}

export default PromoBanner;
