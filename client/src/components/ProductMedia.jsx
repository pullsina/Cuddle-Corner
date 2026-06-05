/* ProductMedia är en liten hjälpar-komponent för att visa produktens
bild eller fallback. Den finns för att jag inte ska skriva samma
bildlogik på flera ställen. */

import { useState } from "react";
import "./ProductMedia.css";

/* Den gör i princip detta:
   - om product.image finns och fungerar → visa <img>
   - om bilden saknas eller laddningen misslyckas → visa product.emoji
   - om showHint={true} → visa texten "Photo coming soon" under emojin
*/
function ProductMedia({
  product,
  className = "",
  imageClassName = "",
  fallbackClassName = "",
  showHint = false,
}) {
  // Sparar om bilden har misslyckats att ladda.
  const [hasImageError, setHasImageError] = useState(false);

  // Bestämmer om vi ska visa bilden eller fallback.
  const hasImage = Boolean(product.image) && !hasImageError;

  return (
    <div className={className}>
      {hasImage ? (
        /* Om bilden finns och inte har fel -> visa den */
        <img
          src={product.image}
          alt={product.imageAlt || product.name}
          className={imageClassName}
          onError={() => setHasImageError(true)} // Om bilden failar -> visa fallback
        />
      ) : (
        /* Fallback-visning med emoji och ev. hint-text */
        <div className={`product-media-fallback ${fallbackClassName}`.trim()}>
          <span className="product-media-emoji">{product.emoji}</span>

          {/* Visar "Photo coming soon" om showHint är true */}
          {showHint && <p className="product-media-hint">Photo coming soon</p>}
        </div>
      )}
    </div>
  );
}

export default ProductMedia;
