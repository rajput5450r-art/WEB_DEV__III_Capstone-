import { useState, useEffect } from "react";
import { get, del } from "../api.js";
import PropertyCard from "../components/PropertyCard.jsx";
import QuickActions from "../components/QuickActions.jsx";

function TenantDashboard() {
  const [saved, setSaved] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setSaved(await get("/saved"));
      setEnquiries(await get("/enquiries/mine"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const removeSaved = async (propertyId) => {
    try {
      await del("/saved/" + propertyId);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Tenant Dashboard</h1>
          <p className="subtitle">Your saved homes and the messages you sent.</p>
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      <QuickActions
        actions={[
          {
            icon: "⌕",
            label: "Browse homes",
            description: "Explore available rentals",
            to: "/"
          },
          {
            icon: "♡",
            label: "Saved homes",
            description: "Return to your favourites",
            count: saved.length,
            to: "#saved-properties"
          },
          {
            icon: "✉",
            label: "My enquiries",
            description: "Check owner replies",
            count: enquiries.length,
            to: "#my-enquiries"
          }
        ]}
      />

      <div className="stats-row">
        <div className="stat-card">
          <p className="stat-value">{saved.length}</p>
          <p className="stat-label">Saved properties</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{enquiries.length}</p>
          <p className="stat-label">Enquiries sent</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">
            {enquiries.filter((e) => e.reply || e.status === "accepted").length}
          </p>
          <p className="stat-label">Owner responses</p>
        </div>
      </div>

      <h2 className="section-title" id="saved-properties">
        Saved Properties
      </h2>
      {saved.length === 0 && (
        <div className="empty">
          You have not saved any property yet.{" "}
          <a href="/">Browse listings</a> to find one.
        </div>
      )}
      <div className="property-grid">
        {saved.map((s) => (
          <PropertyCard key={s._id} property={s.property}>
            <button className="btn-outline" onClick={() => removeSaved(s.property._id)}>
              Remove
            </button>
          </PropertyCard>
        ))}
      </div>

      <h2 className="section-title" id="my-enquiries">
        My Enquiries and Visit Requests
      </h2>
      {enquiries.length === 0 && (
        <div className="empty">Nothing sent yet. Open a property to contact its owner.</div>
      )}
      {enquiries.map((e) => (
        <div className="card" key={e._id} style={{ marginBottom: 14 }}>
          <div className="page-header">
            <h3>{e.property?.title}</h3>
            <span className={"badge " + (e.type === "visit" ? "badge-visit" : "badge-enquiry")}>
              {e.type === "visit" ? "Visit request" : "Enquiry"}
            </span>
          </div>
          {e.visitDate && (
            <p>
              Visit date: {new Date(e.visitDate).toLocaleDateString()}
            </p>
          )}
          <p>Your message: {e.message}</p>
          <p>
            Status: <span className={"badge badge-" + e.status}>{e.status}</span>
          </p>
          {e.reply && (
            <p className="success">
              <strong>Owner reply:</strong> {e.reply}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default TenantDashboard;
