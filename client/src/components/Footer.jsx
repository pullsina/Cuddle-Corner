import { Link } from "react-router-dom";
import copyrightIcon from "../assets/icons/copyright-icon.svg";
import facebookIcon from "../assets/icons/facebook-icon.svg";
import instagramIcon from "../assets/icons/instagram-icon.svg";
import pinterestIcon from "../assets/icons/pinterest-icon.svg";
import "./Footer.css";

const productLinks = [
  { label: "All Plushies", to: "/products" },
  { label: "Bears", to: "/products?category=Bears" },
  { label: "Bunnies", to: "/products?category=Bunnies" },
  { label: "Lions", to: "/products?category=Lions" },
  { label: "Ocean Friends", to: "/products?category=Ocean%20Friends" },
  { label: "Birthday Plushies", to: "/products?search=birthday" },
];

const favoriteLinks = [
  { label: "My Favorites", to: "/favorites" },
  { label: "Gift Ideas", to: "/products?search=gift" },
];

const cartLinks = [
  { label: "View Cart", to: "/cart" },
  { label: "Checkout", to: "/checkout" },
  { label: "Orders & Returns", to: "/about" },
];

const socials = [
  { id: "instagram", icon: instagramIcon, label: "Instagram" },
  { id: "facebook", icon: facebookIcon, label: "Facebook" },
  { id: "pinterest", icon: pinterestIcon, label: "Pinterest" },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link" aria-label="Go to home page">
            <img
              src="/images/logos/cuddle-corner-logo-transparent.png"
              alt="Cuddly Corner"
              className="footer-logo-image"
            />
          </Link>

          <p className="footer-brand-copy">
            Soft plush friends for birthdays, gifts and everyday cuddles.
          </p>

          <div className="footer-socials" aria-label="Social channels">
            {socials.map((social) => (
              <span className="footer-social-icon" key={social.id} aria-label={social.label}>
                <img src={social.icon} alt="" aria-hidden="true" />
              </span>
            ))}
          </div>

          <div className="footer-copyright">
            <img src={copyrightIcon} alt="" aria-hidden="true" />
            <p>2026 Cuddle Corner All rights reserved</p>
          </div>
        </div>

        <div className="footer-column">
          <h3>Products</h3>
          {productLinks.map((link) => (
            <Link key={link.label} to={link.to}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <h3>Favorites</h3>
          {favoriteLinks.map((link) => (
            <Link key={link.label} to={link.to}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="footer-column">
          <h3>Cart</h3>
          {cartLinks.map((link) => (
            <Link key={link.label} to={link.to}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="footer-column footer-contact">
          <h3>Contact</h3>
          <p>hello@cuddlecorner.se</p>
          <p>+46 70 123 45 67</p>
          <p>Malmo, Sweden</p>
        </div>

        <div className="footer-column footer-legal">
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Shipping & Returns</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
