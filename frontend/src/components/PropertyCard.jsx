import { Link } from "react-router-dom";
import PropertyImage from "./PropertyImage.jsx";

function PropertyCard({ property, children }) {
  return (
    <div className="card property-card">
      <PropertyImage src={property.image} alt={property.title} type={property.type} />
      <div className="property-body">
        <div>
          <span className={"badge badge-" + (property.available ? "available" : "rejected")}>
            {property.available ? "Available" : "Rented"}
          </span>
        </div>
        <h3>{property.title}</h3>
        <p className="location">{property.location}</p>
        <p className="rent">
          Rs {property.rent} <small>/ month</small>
        </p>
        <p className="location">
          {property.type.charAt(0).toUpperCase() + property.type.slice(1)} &middot;{" "}
          {property.bedrooms} {property.bedrooms === 1 ? "bedroom" : "bedrooms"}
        </p>
        {property.amenities && property.amenities.length > 0 && (
          <ul className="amenities">
            {property.amenities.slice(0, 4).map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        )}
        <div className="card-actions">
          <Link className="btn-outline" to={"/property/" + property._id}>
            View Details
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
