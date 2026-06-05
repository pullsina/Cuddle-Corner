// Här definierar jag några nycklar som används för att spara data i localStorage,
// samt två hjälpfunktioner för att läsa och skriva data på ett säkert sätt.
export const CART_STORAGE_KEY = "cuddleCornerCart"; // Här sparar jag kundvagnens innehåll så att det finns kvar även om användaren uppdaterar sidan eller kommer tillbaka senare.
export const CHECKOUT_DRAFT_STORAGE_KEY = "cuddleCornerCheckoutDraft"; // Här sparar jag en "utkast" av en order som användaren håller på att göra, så att den inte försvinner om sidan uppdateras eller om användaren kommer tillbaka senare. Det gör att användaren kan fortsätta där den slutade utan att behöva börja om från början.
export const LAST_ORDER_STORAGE_KEY = "cuddleCornerLastOrder"; // Här sparar jag den senaste ordern som användaren har gjort. Det gör att jag kan visa en bekräftelsesida med information om ordern direkt efter att den har lagts, utan att behöva hämta den från servern igen. Det gör också att användaren kan se sin senaste order även om den uppdaterar sidan eller kommer tillbaka senare.

export function readStorage(key, fallbackValue) {
  // Här läser jag från storage på ett säkert sätt, så appen inte kraschar om något saknas.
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
  // Här skriver jag till storage på ett säkert sätt, så UI:t fortsätter fungera även om storage strular.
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
