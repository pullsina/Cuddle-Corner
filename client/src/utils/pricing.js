// En lista med äldre birthday-produkter som inte hade rabattfält från början.
// De ska fortfarande få 20% rabatt automatiskt.
const LEGACY_BIRTHDAY_PRODUCT_IDS = new Set(["1", "2", "3", "4", "5", "6"]);

// Försöker omvandla ett värde till ett nummer.
// Om det inte går → returnera 0.
function toNumber(value) {
  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

// Säkerställer att quantity alltid är ett positivt nummer.
// Om värdet är ogiltigt → returnera 1.
function toQuantity(value) {
  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : 1;
}

export function getDiscountPercent(product) {
  // Nya produkter kan ha egen rabatt, men äldre birthday-produkter
  // ska fortfarande få 20% rabatt även om fältet saknas.
  const rawDiscountPercent = Number(product?.discountPercent);

  // Om produkten har ett giltigt rabattvärde → använd det.
  if (Number.isFinite(rawDiscountPercent)) {
    return Math.max(0, Math.min(100, rawDiscountPercent));
  }

  // Om produkten är markerad som birthday eller finns i legacy-listan → 20% rabatt.
  if (product?.isBirthday || LEGACY_BIRTHDAY_PRODUCT_IDS.has(String(product?.id))) {
    return 20;
  }

  // Annars ingen rabatt.
  return 0;
}

export function getPriceSummary(product) {
  // Den här funktionen räknar ut alla prisvärden på ett ställe
  // så att produktkort, kundvagn, checkout och confirmation
  // alltid visar exakt samma siffror.

  const originalUnitPrice = toNumber(product?.price);
  const discountPercent = getDiscountPercent(product);

  // Om rabatt finns → räkna ut nytt pris, annars använd originalpris.
  const discountedUnitPrice =
    discountPercent > 0
      ? Math.round(originalUnitPrice * (1 - discountPercent / 100))
      : originalUnitPrice;

  const quantity = toQuantity(product?.quantity);

  return {
    discountPercent,
    hasDiscount: discountedUnitPrice < originalUnitPrice,
    quantity,
    originalUnitPrice,
    discountedUnitPrice,
    originalLinePrice: originalUnitPrice * quantity, // pris × antal
    discountedLinePrice: discountedUnitPrice * quantity, // rabattpris × antal
  };
}

export function formatPrice(price) {
  // Formaterar pris enligt svensk standard, t.ex. "199 kr".
  return `${toNumber(price).toLocaleString("sv-SE")} kr`;
}

export function hydrateDiscountProduct(product) {
  // Skydd om produkten är null eller inte ett objekt.
  if (!product || typeof product !== "object") {
    return product;
  }

  // Normaliserar produktens rabattdata så att både gamla och nya produkter
  // beter sig likadant i hela appen.
  const discountPercent = getDiscountPercent(product);

  return {
    ...product,
    discountPercent,
    // Om isBirthday saknas → sätt det baserat på om produkten har rabatt.
    isBirthday: product.isBirthday ?? discountPercent > 0,
  };
}
