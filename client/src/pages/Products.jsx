import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products() {
  // Här sparas alla produkter som hämtas från API:t.
  const [products, setProducts] = useState([]);

  // Laddnings- och felstatus.
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useSearchParams används för att läsa och ändra query-parametrar i URL:en.
  const [searchParams, setSearchParams] = useSearchParams();

  // Hämtar alla produkter när sidan laddas.
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        // Hämtar produkterna från min mock-backend.
        const response = await fetch("http://localhost:3001/products");

        if (!response.ok) {
          throw new Error("Could not fetch products.");
        }

        const data = await response.json();
        setProducts(data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Skapar en lista med kategorier baserat på produkterna.
  // "All" läggs till först för att visa alla produkter.
  const availableCategories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Läser vald kategori från URL:en.
  const selectedCategory = searchParams.get("category") ?? "All";

  // Om kategorin inte finns i listan → fallback till "All".
  const activeCategory = availableCategories.includes(selectedCategory)
    ? selectedCategory
    : "All";

  // Läser söktermen från URL:en.
  const searchQuery = searchParams.get("search")?.trim() ?? "";
  const normalizedSearchQuery = searchQuery.toLowerCase();

  // Filtreringen kombinerar kategori + textsökning i flera fält.
  const filteredProducts = products.filter((product) => {
    // Matchar kategori
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    // Matchar textsökning i namn, kategori och beskrivningar
    const matchesSearch =
      normalizedSearchQuery === "" ||
      [
        product.name,
        product.category,
        product.shortDescription,
        product.longDescription,
      ]
        .filter(Boolean) // Tar bort null/undefined
        .some((value) => value.toLowerCase().includes(normalizedSearchQuery));

    // Produkten visas bara om båda villkoren är uppfyllda.
    return matchesCategory && matchesSearch;
  });

  // Uppdaterar URLen när användaren klickar på en kategori.
  function handleCategorySelect(category) {
    const nextSearchParams = new URLSearchParams(searchParams);

    // Sparar filter i URLen så att refresh och delning fungerar.
    if (category === "All") {
      nextSearchParams.delete("category");
    } else {
      nextSearchParams.set("category", category);
    }

    setSearchParams(nextSearchParams);
  }

  // Laddningsstatus
  if (loading) {
    return (
      <div className="products-page">
        <p>Loading products...</p>
      </div>
    );
  }

  // Felstatus
  if (error) {
    return (
      <div className="products-page">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="products-page">
      {/* Hero-sektion */}
      <section className="products-hero">
        <h1>Find your new cuddly friend</h1>
        <p>
          Explore soft plush toys for birthdays, gifts and everyday cuddles.
        </p>
      </section>

      <section className="products-section">
        <div className="products-header">
          <div>
            <h2>Products</h2>
            <p>{filteredProducts.length} plush friends available</p>
          </div>
        </div>

        {/* Kategorifilter */}
        <div className="filter-buttons">
          {availableCategories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active-filter" : ""}
              onClick={() => handleCategorySelect(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Produktlista */}
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        ) : (
          <p>No products match your current filters.</p>
        )}
      </section>
    </div>
  );
}

export default Products;
