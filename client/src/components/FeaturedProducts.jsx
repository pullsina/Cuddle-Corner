import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  // Här sparar jag de produkter som ska visas som "featured".
  const [featuredProducts, setFeaturedProducts] = useState([]);

  // Visar laddningsstatus medan produkterna hämtas.
  const [loading, setLoading] = useState(true);

  // Sparar eventuella felmeddelanden om något går fel.
  const [error, setError] = useState("");

  // Hämtar produkter från min mock-backend när komponenten laddas.
  useEffect(() => {
    async function fetchFeaturedProducts() {
      try {
        setLoading(true);

        // Hämtar alla produkter från API:t.
        const response = await fetch("http://localhost:3001/products");

        if (!response.ok) {
          throw new Error("Could not fetch featured products.");
        }

        const data = await response.json();

        // Filtrerar fram endast de produkter som är markerade som "isFeatured".
        const featured = data.filter((product) => product.isFeatured);

        setFeaturedProducts(featured);
      } catch (error) {
        // Om något går fel sparas felmeddelandet.
        setError(error.message);
      } finally {
        // Oavsett resultat slutar vi visa laddningsindikatorn.
        setLoading(false);
      }
    }

    fetchFeaturedProducts();
  }, []);

  // Visar laddningstext medan produkterna hämtas.
  if (loading) {
    return (
      <section className="featured-products">
        <p>Loading featured products...</p>
      </section>
    );
  }

  // Visar felmeddelande om något gick fel.
  if (error) {
    return (
      <section className="featured-products">
        <p>{error}</p>
      </section>
    );
  }

  return (
    <section className="featured-products">
      <div className="section-heading">
        <h2>All-time Favorites</h2>
        <p>
          Our most loved plush friends, picked for birthdays, gifts and everyday
          cuddles.
        </p>
      </div>

      {/* Visar alla utvalda produkter i ett grid */}
      <div className="featured-products-grid">
        {featuredProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>

      {/* Länk till hela produktkatalogen */}
      <div className="featured-products-footer">
        <p>Want to see even more birthday-ready plush friends?</p>
        <Link className="featured-products-link" to="/products">
          View all plushies
        </Link>
      </div>
    </section>
  );
}

export default FeaturedProducts;
