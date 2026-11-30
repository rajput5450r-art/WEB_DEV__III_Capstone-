import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { get, post, put } from "../api.js";

function PropertyForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    type: "apartment",
    rent: "",
    bedrooms: 1,
    amenities: "",
    image: "",
    available: true
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      const loadProperty = async () => {
        try {
          const data = await get("/properties/" + id);
          setForm({
            title: data.title,
            description: data.description,
            location: data.location,
            type: data.type,
            rent: data.rent,
            bedrooms: data.bedrooms,
            amenities: data.amenities.join(", "),
            image: data.image,
            available: data.available
          });
        } catch (err) {
          setError(err.message);
        }
      };
      loadProperty();
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = {
      ...form,
      amenities: form.amenities
        .split(",")
        .map((a) => a.trim())
        .filter((a) => a !== "")
    };

    try {
      if (id) {
        await put("/properties/" + id, body);
      } else {
        await post("/properties", body);
      }
      navigate("/owner");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>{id ? "Edit Property" : "Add a Property"}</h1>
          {!id && (
            <p className="subtitle">
              New listings stay pending until the admin approves them.
            </p>
          )}
        </div>
      </div>

      <div className="card form-card">
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="pf-title">Title</label>
            <input id="pf-title" name="title" value={form.title} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label htmlFor="pf-desc">Description</label>
            <textarea
              id="pf-desc"
              name="description"
              rows="3"
              value={form.description}
              onChange={handleChange}
            />
          </div>
          <div className="form-grid">
            <div className="form-row">
              <label htmlFor="pf-location">Location (area)</label>
              <input
                id="pf-location"
                name="location"
                value={form.location}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <label htmlFor="pf-type">Type</label>
              <select id="pf-type" name="type" value={form.type} onChange={handleChange}>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="room">Room</option>
                <option value="pg">PG</option>
              </select>
            </div>
            <div className="form-row">
              <label htmlFor="pf-rent">Rent per month (Rs)</label>
              <input
                type="number"
                id="pf-rent"
                name="rent"
                value={form.rent}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <label htmlFor="pf-bed">Bedrooms</label>
              <input
                type="number"
                id="pf-bed"
                name="bedrooms"
                value={form.bedrooms}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-row">
            <label htmlFor="pf-amen">Amenities (separate with commas)</label>
            <input
              id="pf-amen"
              name="amenities"
              placeholder="Parking, Lift, Wi-Fi"
              value={form.amenities}
              onChange={handleChange}
            />
          </div>
          <div className="form-row">
            <label htmlFor="pf-image">Image URL</label>
            <input id="pf-image" name="image" value={form.image} onChange={handleChange} />
          </div>
          {id && (
            <div className="form-row">
              <label className="checkbox-label" htmlFor="pf-avail">
                <input
                  type="checkbox"
                  id="pf-avail"
                  checked={form.available}
                  onChange={(e) => setForm({ ...form, available: e.target.checked })}
                />
                Available for rent
              </label>
            </div>
          )}
          <button type="submit">{id ? "Save changes" : "Submit for approval"}</button>
        </form>
      </div>
    </div>
  );
}

export default PropertyForm;
