import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CategorySection.css";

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

function getCardsPerView() {
  if (typeof window === "undefined") {
    return 4;
  }

  if (window.innerWidth <= 560) {
    return 1;
  }

  if (window.innerWidth <= 900) {
    return 2;
  }

  return 4;
}

function CategorySection() {
  const [cardsPerView, setCardsPerView] = useState(getCardsPerView);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    function handleResize() {
      const nextCardsPerView = getCardsPerView();
      const maxStartIndex = Math.max(0, categories.length - nextCardsPerView);

      setCardsPerView(nextCardsPerView);
      setStartIndex((currentIndex) => Math.min(currentIndex, maxStartIndex));
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxStartIndex = Math.max(0, categories.length - cardsPerView);
  const visibleCategories = categories.slice(startIndex, startIndex + cardsPerView);

  function handlePrevious() {
    setStartIndex((currentIndex) => Math.max(0, currentIndex - 1));
  }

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
        <button
          type="button"
          className="category-arrow"
          onClick={handlePrevious}
          disabled={startIndex === 0}
          aria-label="Show previous categories"
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div className="category-viewport">
          <div
            className="category-grid"
            style={{ "--category-columns": visibleCategories.length }}
          >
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
