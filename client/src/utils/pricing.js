const LEGACY_BIRTHDAY_PRODUCT_IDS = new Set(["1", "2", "3", "4", "5", "6"]);

function toNumber(value) {
  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

function toQuantity(value) {
  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : 1;
}

export function getDiscountPercent(product) {
  const rawDiscountPercent = Number(product?.discountPercent);

  if (Number.isFinite(rawDiscountPercent)) {
    return Math.max(0, Math.min(100, rawDiscountPercent));
  }

  if (product?.isBirthday || LEGACY_BIRTHDAY_PRODUCT_IDS.has(String(product?.id))) {
    return 20;
  }

  return 0;
}

export function getPriceSummary(product) {
  const originalUnitPrice = toNumber(product?.price);
  const discountPercent = getDiscountPercent(product);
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
    originalLinePrice: originalUnitPrice * quantity,
    discountedLinePrice: discountedUnitPrice * quantity,
  };
}

export function formatPrice(price) {
  return `${toNumber(price).toLocaleString("sv-SE")} kr`;
}

export function hydrateDiscountProduct(product) {
  if (!product || typeof product !== "object") {
    return product;
  }

  const discountPercent = getDiscountPercent(product);

  return {
    ...product,
    discountPercent,
    isBirthday: product.isBirthday ?? discountPercent > 0,
  };
}
