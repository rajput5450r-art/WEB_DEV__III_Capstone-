import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { get, post } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import PropertyCard from "../components/PropertyCard.jsx";

function Home() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    minRent: "",
    maxRent: "",
    minBedrooms: "",
    maxBedrooms: "",
    sort: "newest"
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadProperties = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams(filters).toString();
      const data = await get("/properties?" + query);
      setProperties(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadProperties();
  };

  const saveProperty = async (id) => {
    setMessage("");
    setError("");
    try {
      await post("/saved", { propertyId: id });
      setMessage("Property saved to your list");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      {!user && (
        <section className="hero">
          <p className="hero-eyebrow">RENTEASY · FIND YOUR PLACE</p>
          <h1>Find your next home, the easy way</h1>
          <p>
            Verified listings from local owners. Search by area, budget and
            bedrooms, save your favourites and request a visit in a few clicks.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-light" to="/register">
              Get started as a tenant
            </Link>
            <Link className="btn btn-ghost-light" to="/register">
              List your property
            </Link>
          </div>
          <div className="hero-highlights">
            <span>
              <strong>5</strong> home types
            </span>
            <span>Search by area, budget and bedrooms</span>
          </div>
        </section>
      )}

      <div className="filter-bar">
        <form onSubmit={handleSearch}>
          <div className="field">
            <label htmlFor="f-location">Location</label>
            <input
              id="f-location"
              name="location"
              placeholder="Any area"
              value={filters.location}
              onChange={handleChange}
            />
          </div>
          <div className="field">
            <label htmlFor="f-type">Type</label>
            <select id="f-type" name="type" value={filters.type} onChange={handleChange}>
              <option value="">All types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="room">Room</option>
              <option value="pg">PG</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-minrent">Min rent</label>
            <input
              type="number"
              id="f-minrent"
              name="minRent"
              placeholder="0"
              value={filters.minRent}
              onChange={handleChange}
            />
          </div>
          <div className="field">
            <label htmlFor="f-maxrent">Max rent</label>
            <input
              type="number"
              id="f-maxrent"
              name="maxRent"
              placeholder="Any"
              value={filters.maxRent}
              onChange={handleChange}
            />
          </div>
          <div className="field">
            <label htmlFor="f-minbed">Min bedrooms</label>
            <input
              type="number"
              id="f-minbed"
              name="minBedrooms"
              placeholder="Any"
              value={filters.minBedrooms}
              onChange={handleChange}
            />
          </div>
          <div className="field">
            <label htmlFor="f-maxbed">Max bedrooms</label>
            <input
              type="number"
              id="f-maxbed"
              name="maxBedrooms"
              placeholder="Any"
              value={filters.maxBedrooms}
              onChange={handleChange}
            />
          </div>
          <div className="field">
            <label htmlFor="f-sort">Sort by</label>
            <select id="f-sort" name="sort" value={filters.sort} onChange={handleChange}>
              <option value="newest">Newest first</option>
              <option value="rentAsc">Rent: low to high</option>
              <option value="rentDesc">Rent: high to low</option>
              <option value="bedrooms">Most bedrooms</option>
            </select>
          </div>
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="page-header">
        <div>
          <h1>Available Properties</h1>
          <p className="subtitle">
            {loading
              ? "Loading listings..."
              : properties.length + (properties.length === 1 ? " listing found" : " listings found")}
          </p>
        </div>
      </div>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      {!loading && properties.length === 0 && (
        <div className="empty">
          No properties match your search. Try widening the filters.
        </div>
      )}

      <div className="property-grid">
        {properties.map((p) => (
          <PropertyCard key={p._id} property={p}>
            {user && user.role === "tenant" && (
              <button className="btn-outline" onClick={() => saveProperty(p._id)}>
                Save
              </button>
            )}
          </PropertyCard>
        ))}
      </div>
    </div>
  );
}

export default Home;
