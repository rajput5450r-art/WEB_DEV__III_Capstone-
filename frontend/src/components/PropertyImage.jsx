import { useState } from "react";

const formatType = (type = "home") =>
  type.toLowerCase() === "pg" ? "PG" : type.charAt(0).toUpperCase() + type.slice(1);

function PropertyImage({ src, alt, type, variant = "" }) {
  const [unavailable, setUnavailable] = useState(!src);

  if (unavailable) {
    return (
      <div
        className={`property-visual property-visual-${type || "home"} ${variant}`}
        role="img"
        aria-label={`${formatType(type)} listing image placeholder`}
      >
        <span className="property-visual-orbit" />
        <span className="property-visual-kicker">RENTEASY COLLECTION</span>
        <span className="property-visual-type">{formatType(type)}</span>
      </div>
    );
  }

  return (
    <img
      className={`property-photo ${variant}`}
      src={src}
      alt={alt}
      onError={() => setUnavailable(true)}
    />
  );
}

export default PropertyImage;
