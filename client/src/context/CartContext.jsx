/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { CART_STORAGE_KEY, readStorage, writeStorage } from "../utils/storage";
import { getPriceSummary, hydrateDiscountProduct } from "../utils/pricing";

const CartContext = createContext();

function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = readStorage(CART_STORAGE_KEY, []);
    return Array.isArray(storedCart)
      ? storedCart.map((item) => hydrateDiscountProduct(item))
      : [];
  });
  const [cartToast, setCartToast] = useState(null);

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, cartItems);
  }, [cartItems]);

  function addToCart(product) {
    const normalizedProduct = hydrateDiscountProduct(product);
    setCartToast({
      id: Date.now(),
      productName: normalizedProduct.name,
    });

    setCartItems((currentCartItems) => {
      const existingItem = currentCartItems.find(
        (item) => item.id === normalizedProduct.id
      );

      if (existingItem) {
        return currentCartItems.map((item) =>
          item.id === normalizedProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentCartItems,
        {
          ...normalizedProduct,
          quantity: 1,
        },
      ];
    });
  }

  function removeFromCart(productId) {
    setCartItems((currentCartItems) =>
      currentCartItems.filter((item) => item.id !== productId)
    );
  }

  function increaseQuantity(productId) {
    setCartItems((currentCartItems) =>
      currentCartItems.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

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

  function clearCart() {
    setCartItems([]);
  }

  function dismissCartToast() {
    setCartToast(null);
  }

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

function useCart() {
  return useContext(CartContext);
}

export { CartProvider, useCart };
