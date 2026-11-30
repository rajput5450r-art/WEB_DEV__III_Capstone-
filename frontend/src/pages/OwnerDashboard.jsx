import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { get, del } from "../api.js";
import OwnerEnquiryCard from "../components/OwnerEnquiryCard.jsx";
import QuickActions from "../components/QuickActions.jsx";
import PropertyImage from "../components/PropertyImage.jsx";

function OwnerDashboard() {
  const [properties, setProperties] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setProperties(await get("/properties/mine"));
      setEnquiries(await get("/enquiries/owner"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteProperty = async (id) => {
    if (window.confirm("Delete this property?")) {
      try {
        await del("/properties/" + id);
        loadData();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const pendingCount = properties.filter((p) => p.status === "pending").length;
  const unansweredCount = enquiries.filter((e) => e.status === "pending").length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Owner Dashboard</h1>
          <p className="subtitle">Manage your listings and answer tenants.</p>
        </div>
        <Link className="btn" to="/add">
          + Add Property
        </Link>
      </div>

      {error && <p className="error">{error}</p>}

      <QuickActions
        actions={[
          {
            icon: "+",
            label: "Add a listing",
            description: "Share a property for review",
            to: "/add"
          },
          {
            icon: "⌂",
            label: "My properties",
            description: "Edit availability or details",
            count: properties.length,
            to: "#my-properties"
          },
          {
            icon: "✉",
            label: "Tenant enquiries",
            description: "Reply to new messages",
            count: unansweredCount,
            to: "#owner-enquiries"
          }
        ]}
      />

      <div className="stats-row">
        <div className="stat-card">
          <p className="stat-value">{properties.length}</p>
          <p className="stat-label">My listings</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{pendingCount}</p>
          <p className="stat-label">Awaiting approval</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">
            {enquiries.filter((e) => e.status === "pending").length}
          </p>
          <p className="stat-label">Unanswered enquiries</p>
        </div>
      </div>

      <h2 className="section-title" id="my-properties">
        My Properties
      </h2>
      {properties.length === 0 && (
        <div className="empty">
          You have not added any property yet.{" "}
          <Link to="/add">Add your first listing</Link>.
        </div>
      )}
      <div className="property-grid">
        {properties.map((p) => (
          <div className="card property-card" key={p._id}>
            <PropertyImage src={p.image} alt={p.title} type={p.type} />
            <div className="property-body">
              <div className="card-actions" style={{ paddingTop: 0 }}>
                <span className={"badge badge-" + p.status}>{p.status}</span>
                <span
                  className={
                    "badge " + (p.available ? "badge-available" : "badge-rejected")
                  }
                >
                  {p.available ? "Available" : "Not available"}
                </span>
              </div>
              <h3>{p.title}</h3>
              <p className="location">{p.location}</p>
              <p className="rent">
                Rs {p.rent} <small>/ month</small>
              </p>
              <p className="location">
                {p.type} &middot; {p.bedrooms}{" "}
                {p.bedrooms === 1 ? "bedroom" : "bedrooms"}
              </p>
              <div className="card-actions">
                <Link className="btn-outline" to={"/edit/" + p._id}>
                  Edit
                </Link>
                <button className="btn-danger" onClick={() => deleteProperty(p._id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title" id="owner-enquiries">
        Enquiries and Visit Requests
      </h2>
      {enquiries.length === 0 && (
        <div className="empty">Nothing received yet.</div>
      )}
      {enquiries.map((e) => (
        <div key={e._id} style={{ marginBottom: 14 }}>
          <OwnerEnquiryCard enquiry={e} onDone={loadData} />
        </div>
      ))}
    </div>
  );
}

export default OwnerDashboard;
