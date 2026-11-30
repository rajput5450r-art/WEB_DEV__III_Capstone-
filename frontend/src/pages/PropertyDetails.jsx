import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { get, post } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import PropertyImage from "../components/PropertyImage.jsx";

function PropertyDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [form, setForm] = useState({ type: "enquiry", message: "", visitDate: "" });
  const [info, setInfo] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProperty = async () => {
      try {
        const data = await get("/properties/" + id);
        setProperty(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadProperty();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveProperty = async () => {
    setInfo("");
    setError("");
    try {
      await post("/saved", { propertyId: id });
      setInfo("Property saved to your list");
    } catch (err) {
      setError(err.message);
    }
  };

  const sendEnquiry = async (e) => {
    e.preventDefault();
    setInfo("");
    setError("");
    try {
      await post("/enquiries", { propertyId: id, ...form });
      setInfo("Sent to the owner");
      setForm({ type: "enquiry", message: "", visitDate: "" });
    } catch (err) {
      setError(err.message);
    }
  };

  if (!property) {
    return error ? <p className="error">{error}</p> : <div className="empty">Loading...</div>;
  }

  const isTenant = user && user.role === "tenant";

  return (
    <div>
      <Link to="/">&larr; Back to all properties</Link>

      <div className="details-layout" style={{ marginTop: 12 }}>
        <div className="card">
          <PropertyImage
            src={property.image}
            alt={property.title}
            type={property.type}
            variant="detail-image"
          />
          <h1>{property.title}</h1>
          <p className="location" style={{ color: "var(--muted)" }}>
            {property.location}
          </p>
          <p>{property.description}</p>

          <div className="details-meta">
            <div className="meta-box">
              <p className="meta-label">Type</p>
              <p className="meta-value">
                {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
              </p>
            </div>
            <div className="meta-box">
              <p className="meta-label">Bedrooms</p>
              <p className="meta-value">{property.bedrooms}</p>
            </div>
            <div className="meta-box">
              <p className="meta-label">Owner</p>
              <p className="meta-value">{property.owner?.name}</p>
            </div>
            <div className="meta-box">
              <p className="meta-label">Availability</p>
              <p className="meta-value">
                {property.available ? "Available" : "Not available"}
              </p>
            </div>
          </div>

          {property.amenities && property.amenities.length > 0 && (
            <>
              <h3>Amenities</h3>
              <ul className="amenities">
                {property.amenities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="card enquiry-panel">
          <p className="rent">
            Rs {property.rent} <small>/ month</small>
          </p>
          <p className="location" style={{ color: "var(--muted)" }}>
            {property.location}
          </p>

          {!user && (
            <p>
              <Link to="/login">Login</Link> as a tenant to save this property or
              contact the owner.
            </p>
          )}

          {isTenant && property.status === "approved" && property.available && (
            <>
              <button className="btn-outline" onClick={saveProperty} style={{ width: "100%", marginBottom: 16 }}>
                Save Property
              </button>

              <h3>Contact the Owner</h3>
              <form onSubmit={sendEnquiry}>
                <div className="form-row">
                  <label htmlFor="enq-type">I want to</label>
                  <select id="enq-type" name="type" value={form.type} onChange={handleChange}>
                    <option value="enquiry">Ask a question</option>
                    <option value="visit">Request a visit</option>
                  </select>
                </div>
                {form.type === "visit" && (
                  <div className="form-row">
                    <label htmlFor="enq-date">Visit date</label>
                    <input
                      type="date"
                      id="enq-date"
                      name="visitDate"
                      value={form.visitDate}
                      onChange={handleChange}
                    />
                  </div>
                )}
                <div className="form-row">
                  <label htmlFor="enq-message">Message</label>
                  <textarea
                    id="enq-message"
                    name="message"
                    rows="3"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
                <button type="submit" style={{ width: "100%" }}>
                  Send
                </button>
              </form>
            </>
          )}

          {info && <p className="success">{info}</p>}
          {error && <p className="error">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;
