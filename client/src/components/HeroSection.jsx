import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./HeroSection.css";

// En lista med alla slides som visas i hero-karusellen.
// Varje slide representerar en födelsedagsprodukt med bild, text och rabatt.
const birthdaySlides = [
  {
    id: "3",
    name: "Milo Birthday Bear",
    category: "Bears",
    description: "A soft bear with a party hat and a heart full of hugs.",
    price: 249,
    emoji: "🧸",
    image: "/images/products/milo-birthday-bear-main.png",
    imageAlt: "Milo Birthday Bear plush toy with party hat",
    heroImage: "/images/hero/milo-birthday-bear-cutout.webp",
    slideTitle: "A bear hug for the birthday star",
    slideDescription: "Soft, sweet and ready to celebrate.",
    isBirthday: true,
    discountPercent: 20,
  },
  {
    id: "2",
    name: "Luna Party Bunny",
    category: "Bunnies",
    description: "A cuddly bunny for wishes, giggles and cake.",
    price: 199,
    emoji: "🐰",
    image: "/images/products/luna-party-bunny-main.png",
    imageAlt: "Luna Party Bunny plush toy with party hat",
    heroImage: "/images/hero/luna-party-bunny-cutout.webp",
    slideTitle: "Hop into birthday magic",
    slideDescription: "A cuddly bunny for wishes, giggles and cake.",
    isBirthday: true,
    discountPercent: 20,
  },
  {
    id: "1",
    name: "Leo Celebration Lion",
    category: "Lions",
    description: "A gentle lion with a big heart and birthday spirit.",
    price: 279,
    emoji: "🦁",
    image: "/images/products/leo-celebration-lion-main.png",
    imageAlt: "Leo Celebration Lion plush toy with party hat",
    heroImage: "/images/hero/leo-celebration-lion-cutout.webp",
    slideTitle: "The party animal we all deserve",
    slideDescription: "A gentle lion with a big heart and birthday spirit.",
    isBirthday: true,
    discountPercent: 20,
  },
];

function HeroSection() {
  const { addToCart } = useCart();
  // Vilken slide som visas just nu.
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  // Styr fade-in/fade-out animationen när slide byts.
  const [isSlideVisible, setIsSlideVisible] = useState(true);
  // Refs för att hålla koll på timers och animation frames så att de kan rensas när komponenten unmountas eller när slide byts manuellt.
  const slideSwapTimeoutRef = useRef(null);
  const slideRevealFrameRef = useRef(null);
  // Den aktiva sliden baseras på activeSlideIndex.
  const activeSlide = birthdaySlides[activeSlideIndex];

  // En funktion som rensar timers och animation frames för slide-transitionen.
  const clearSlideTransition = useCallback(() => {
    if (slideSwapTimeoutRef.current) {
      window.clearTimeout(slideSwapTimeoutRef.current);
      slideSwapTimeoutRef.current = null;
    }

    if (slideRevealFrameRef.current) {
      window.cancelAnimationFrame(slideRevealFrameRef.current);
      slideRevealFrameRef.current = null;
    }
  }, []);

  // Byter slide med en liten fade-out → byte → fade-in animation.
  const changeSlide = useCallback((nextIndex) => {
    if (nextIndex === activeSlideIndex) {
      return; // Om man klickar på samma slide händer inget.
    }

    clearSlideTransition();
    setIsSlideVisible(false);

    // Efter en kort timeout byts sliden och fade-in animationen startar.
    slideSwapTimeoutRef.current = window.setTimeout(() => {
      setActiveSlideIndex(nextIndex);
      slideSwapTimeoutRef.current = null;

      // Använder två animation frames för att säkerställa att "isSlideVisible" ändras i en separat frame efter att sliden bytts, så att CSS-transitionen triggas korrekt.
      slideRevealFrameRef.current = window.requestAnimationFrame(() => {
        slideRevealFrameRef.current = window.requestAnimationFrame(() => {
          setIsSlideVisible(true); // Starta fade-in
          slideRevealFrameRef.current = null;
        });
      });
    }, 220);
  }, [activeSlideIndex, clearSlideTransition]);

  // Byter slide automatiskt var 6,8 sekund.
  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      changeSlide((activeSlideIndex + 1) % birthdaySlides.length);
    }, 6800);

    return () => window.clearInterval(slideTimer);
  }, [activeSlideIndex, changeSlide]);

  // Rensar slide-transition timers och animation frames när komponenten 
  // unmountas eller när sliden byts manuellt, för att undvika minnesläckor och oönskade state-uppdateringar.
  useEffect(() => clearSlideTransition, [clearSlideTransition]);

  return (
    <section className="hero-section">
      <div className="hero-carousel-panel">
        <div className="hero-carousel-shell">
          <div className="hero-carousel-controls" aria-label="Birthday plushie slides">
            {birthdaySlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                className={`hero-dot ${index === activeSlideIndex ? "active" : ""}`.trim()}
                onClick={() => changeSlide(index)}
                aria-label={`Show ${slide.name}`}
                aria-pressed={index === activeSlideIndex}
              />
            ))}
          </div>

          <div className="hero-discount-flower">
            <strong>20% off</strong>
            <span>all birthday plushies</span>
          </div>

          <div
            className={`hero-slide-layout ${isSlideVisible ? "is-visible" : "is-hidden"}`.trim()}
            key={activeSlide.id}
          >
            <div className="hero-slide-figure-column">
              <Link
                className="hero-slide-image-link"
                to={`/products/${activeSlide.id}`}
                aria-label={`View ${activeSlide.name}`}
              >
                <img
                  src={activeSlide.heroImage}
                  alt={activeSlide.imageAlt}
                  className="hero-slide-image"
                />
              </Link>

              <button
                className="hero-add-button"
                type="button"
                onClick={() => addToCart(activeSlide)}
              >
                Add to cart
              </button>
            </div>

            <div className="hero-slide-copy">
              <h2>{activeSlide.slideTitle}</h2>
              <p>{activeSlide.slideDescription}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-static-panel">
        <p className="hero-kicker">Birthday collection</p>
        <h1>Birthday cuddles made extra special</h1>
        <p className="hero-description">
          Discover soft plush friends ready to bring smiles, hugs and a little
          magic to every celebration.
        </p>

        <div className="hero-actions">
          <Link className="primary-button" to="/products?search=birthday">
            Shop birthday plushies
          </Link>
          <Link className="secondary-button" to="/products">
            View all plushies
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
