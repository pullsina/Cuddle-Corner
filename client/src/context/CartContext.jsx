/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { CART_STORAGE_KEY, readStorage, writeStorage } from "../utils/storage";
import { getPriceSummary, hydrateDiscountProduct } from "../utils/pricing";

const CartContext = createContext();

function CartProvider({ children }) {
  // Laddar varukorgen från localStorage när appen startar.
  // Detta gör att kundvagnen inte försvinner när man uppdaterar sidan.
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = readStorage(CART_STORAGE_KEY, []);

    // Om datan är en lista normaliseras varje produkt
    // så att rabatter och birthday-logik fungerar korrekt.
    return Array.isArray(storedCart)
      ? storedCart.map((item) => hydrateDiscountProduct(item))
      : [];
  });

  // Sparar info om senaste "added to cart"-notisen.
  const [cartToast, setCartToast] = useState(null);

  // Varje gång kundvagnen ändras sparas den i localStorage.
  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, cartItems);
  }, [cartItems]);

  // Lägger till en produkt i kundvagnen.
  function addToCart(product) {
    const normalizedProduct = hydrateDiscountProduct(product);

    // Visar toasten med produktens namn.
    setCartToast({
      id: Date.now(),
      productName: normalizedProduct.name,
    });

    setCartItems((currentCartItems) => {
      const existingItem = currentCartItems.find(
        (item) => item.id === normalizedProduct.id
      );

      // Om produkten redan finns → öka quantity.
      if (existingItem) {
        return currentCartItems.map((item) =>
          item.id === normalizedProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      // Annars läggs den in som en ny rad.
      return [
        ...currentCartItems,
        {
          ...normalizedProduct,
          quantity: 1,
        },
      ];
    });
  }

  // Tar bort en produkt helt från kundvagnen.
  function removeFromCart(productId) {
    setCartItems((currentCartItems) =>
      currentCartItems.filter((item) => item.id !== productId)
    );
  }

  // Ökar antalet av en produkt.
  function increaseQuantity(productId) {
    setCartItems((currentCartItems) =>
      currentCartItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // Minskar antalet av en produkt.
  // Om quantity blir 0 tas produkten bort.
  function decreaseQuantity(productId) {
    setCartItems((currentCartItems) =>
      currentCartItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Tömmer hela kundvagnen.
  function clearCart() {
    setCartItems([]);
  }

  // Stänger toasten.
  function dismissCartToast() {
    setCartToast(null);
  }

  // Räknar ut totalsummor på ett ställe så att cart, checkout och confirmation
  // alltid visar samma siffror.
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const cartOriginalTotal = cartItems.reduce(
    (total, item) => total + getPriceSummary(item).originalLinePrice,
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) => total + getPriceSummary(item).discountedLinePrice,
    0
  );

  const cartSavingsTotal = cartOriginalTotal - cartTotal;

  // Allt som ska vara tillgängligt i hela appen via useCart().
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    cartCount,
    cartOriginalTotal,
    cartTotal,
    cartSavingsTotal,
    cartToast,
    dismissCartToast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// En liten hjälpfunktion för att använda CartContext enklare.
function useCart() {
  return useContext(CartContext);
}

export { CartProvider, useCart };
