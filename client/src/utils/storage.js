export const CART_STORAGE_KEY = "cuddleCornerCart";
export const CHECKOUT_DRAFT_STORAGE_KEY = "cuddleCornerCheckoutDraft";
export const LAST_ORDER_STORAGE_KEY = "cuddleCornerLastOrder";

export function readStorage(key, fallbackValue) {
  if (typeof window === "undefined") {
    return fallbackValue;
  }

  try {
    const storedValue = window.localStorage.getItem(key);

    if (!storedValue) {
      return fallbackValue;
    }

    const parsedValue = JSON.parse(storedValue);
    return parsedValue ?? fallbackValue;
  } catch {
    return fallbackValue;
  }
}

export function writeStorage(key, value) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    if (value === null || value === undefined) {
      window.localStorage.removeItem(key);
      return;
    }

    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage write errors so the UI keeps working.
  }
}
