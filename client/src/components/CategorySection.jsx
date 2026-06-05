import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CategorySection.css";

// En lista med alla kategorier som ska visas i karusellen.
// Varje kategori har ett id, namn och en bild.
const categories = [
  {
    id: 1,
    name: "Bears",
    image: "/images/categories/bears-category.webp",
    imageAlt: "Birthday teddy bear category preview",
  },
  {
    id: 2,
    name: "Bunnies",
    image: "/images/categories/bunnies-category.webp",
    imageAlt: "Birthday bunny category preview",
  },
  {
    id: 3,
    name: "Lions",
    image: "/images/categories/lions-category.webp",
    imageAlt: "Birthday lion category preview",
  },
  {
    id: 4,
    name: "Ocean Friends",
    image: "/images/categories/ocean-friends-category.webp",
    imageAlt: "Ocean plush category preview",
  },
  {
    id: 5,
    name: "Fantasy Plushies",
    image: "/images/categories/fantasy-plushies-category.webp",
    imageAlt: "Fantasy plush category preview",
  },
  {
    id: 6,
    name: "Wild Friends",
    image: "/images/categories/wilde-friends-category.webp",
    imageAlt: "Wild plush category preview",
  },
];

// En funktion som bestämmer hur många kort som ska synas samtidigt
// beroende på skärmens bredd.
function getCardsPerView() {
  if (typeof window === "undefined") {
    return 4;
  }

  if (window.innerWidth <= 560) {
    return 1; // Mobil: visa 1 kort
  }

  if (window.innerWidth <= 900) {
    return 2; // Tablet: visa 2 kort
  }

  return 4; // Desktop: visa 4 kort
}

function CategorySection() {
  // Hur många kort som ska visas just nu
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView);

  // Vilket index karusellen börjar på (för att kunna bläddra)
  const [startIndex, setStartIndex] = useState(0);

  // Lyssnar på fönsterstorlek och uppdaterar karusellen när användaren ändrar storlek.
  useEffect(() => {
    function handleResize() {
      const nextCardsPerView = getCardsPerView();
      const maxStartIndex = Math.max(0, categories.length - nextCardsPerView);

      setCardsPerView(nextCardsPerView);

      // Ser till att startIndex inte hamnar utanför listans gränser.
      setStartIndex((currentIndex) => Math.min(currentIndex, maxStartIndex));
    }

    window.addEventListener("resize", handleResize);

    // Städa upp event listener när komponenten tas bort.
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Max hur långt man kan bläddra åt höger
  const maxStartIndex = Math.max(0, categories.length - cardsPerView);

  // De kategorier som ska visas just nu i karusellen
  const visibleCategories = categories.slice(startIndex, startIndex + cardsPerView);

  // Flytta karusellen ett steg åt vänster
  function handlePrevious() {
    setStartIndex((currentIndex) => Math.max(0, currentIndex - 1));
  }

  // Flytta karusellen ett steg åt höger
  function handleNext() {
    setStartIndex((currentIndex) => Math.min(maxStartIndex, currentIndex + 1));
  }

  return (
    <section className="category-section">
      <div className="section-heading">
        <h2>Shop by category</h2>
        <p>Find the perfect soft friend for every little personality.</p>
      </div>

      <div className="category-carousel">
        {/* Knapp för att bläddra bakåt */}
        <button
          type="button"
          className="category-arrow"
          onClick={handlePrevious}
          disabled={startIndex === 0}
          aria-label="Show previous categories"
        >
          <span aria-hidden="true">‹</span>
        </button>

        {/* Själva karusellens synliga område */}
        <div className="category-viewport">
          <div
            className="category-grid"
            style={{ "--category-columns": visibleCategories.length }}
          >
            {/* Renderar varje synlig kategori som en klickbar länk */}
            {visibleCategories.map((category) => (
              <Link
                className="category-card"
                key={category.id}
                to={`/products?category=${encodeURIComponent(category.name)}`}
              >
                <div className="category-card-media">
                  <img
                    className="category-card-image"
                    src={category.image}
                    alt={category.imageAlt}
                  />
                </div>
                <h3>{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>

        {/* Knapp för att bläddra framåt */}
        <button
          type="button"
          className="category-arrow"
          onClick={handleNext}
          disabled={startIndex === maxStartIndex}
          aria-label="Show next categories"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </section>
  );
}

export default CategorySection;
