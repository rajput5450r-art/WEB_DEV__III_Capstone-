import { useState, useEffect } from "react";
import { get, put } from "../api.js";
import QuickActions from "../components/QuickActions.jsx";
import PropertyImage from "../components/PropertyImage.jsx";

function AdminDashboard() {
  const [pending, setPending] = useState([]);
  const [areaRent, setAreaRent] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setPending(await get("/admin/properties/pending"));
      setAreaRent(await get("/admin/area-rent"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const changeStatus = async (id, status) => {
    try {
      await put("/admin/properties/" + id + "/status", { status });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const totalListings = areaRent.reduce((sum, a) => sum + a.totalProperties, 0);
  const overallAverage =
    totalListings > 0
      ? Math.round(
          areaRent.reduce((sum, a) => sum + a.averageRent * a.totalProperties, 0) /
            totalListings
        )
      : 0;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="subtitle">
            Review new listings before they go live and watch rent trends by area.
          </p>
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      <QuickActions
        actions={[
          {
            icon: "✓",
            label: "Review listings",
            description: "Approve or reject new properties",
            count: pending.length,
            to: "#pending-listings"
          },
          {
            icon: "↗",
            label: "Rent trends",
            description: "Compare average rent by area",
            to: "#rent-trends"
          },
          {
            icon: "⌂",
            label: "Browse marketplace",
            description: "See the public listing experience",
            to: "/"
          }
        ]}
      />

      <div className="stats-row">
        <div className="stat-card">
          <p className="stat-value">{pending.length}</p>
          <p className="stat-label">Pending approval</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{totalListings}</p>
          <p className="stat-label">Approved listings</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{areaRent.length}</p>
          <p className="stat-label">Areas covered</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{overallAverage}</p>
          <p className="stat-label">Avg rent (Rs)</p>
        </div>
      </div>

      <h2 className="section-title" id="pending-listings">
        Listings Waiting for Approval
      </h2>
      {pending.length === 0 && (
        <div className="empty">No pending listings. Everything has been reviewed.</div>
      )}
      <div className="property-grid">
        {pending.map((p) => (
          <div className="card property-card" key={p._id}>
            <PropertyImage src={p.image} alt={p.title} type={p.type} />
            <div className="property-body">
              <div>
                <span className="badge badge-pending">Pending</span>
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
              <p style={{ fontSize: "0.9rem" }}>{p.description}</p>
              <p className="location">
                Owner: {p.owner?.name} ({p.owner?.email})
              </p>
              <div className="card-actions">
                <button className="btn-success" onClick={() => changeStatus(p._id, "approved")}>
                  Approve
                </button>
                <button className="btn-danger" onClick={() => changeStatus(p._id, "rejected")}>
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title" id="rent-trends">
        Average Rent by Area
      </h2>
      {areaRent.length === 0 ? (
        <div className="empty">No approved properties yet.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Area</th>
                <th>Average rent (Rs)</th>
                <th>Properties</th>
              </tr>
            </thead>
            <tbody>
              {areaRent.map((a) => (
                <tr key={a.location}>
                  <td>{a.location}</td>
                  <td>{a.averageRent}</td>
                  <td>{a.totalProperties}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
