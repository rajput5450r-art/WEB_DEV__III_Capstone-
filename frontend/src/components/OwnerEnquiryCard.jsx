import { useState } from "react";
import { put } from "../api.js";

function OwnerEnquiryCard({ enquiry, onDone }) {
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");

  const send = async (status) => {
    try {
      await put("/enquiries/" + enquiry._id, { status, reply });
      onDone();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <div className="page-header">
        <h3>{enquiry.property?.title}</h3>
        <span className={"badge " + (enquiry.type === "visit" ? "badge-visit" : "badge-enquiry")}>
          {enquiry.type === "visit" ? "Visit request" : "Enquiry"}
        </span>
      </div>
      <p>
        From: <strong>{enquiry.tenant?.name}</strong> ({enquiry.tenant?.email})
      </p>
      {enquiry.visitDate && (
        <p>Preferred visit date: {new Date(enquiry.visitDate).toLocaleDateString()}</p>
      )}
      <p>Message: {enquiry.message}</p>
      <p>
        Status: <span className={"badge badge-" + enquiry.status}>{enquiry.status}</span>
      </p>
      {enquiry.reply && (
        <p className="success">Your reply: {enquiry.reply}</p>
      )}

      {enquiry.status === "pending" && (
        <div className="form-row">
          <label>Your reply</label>
          <textarea
            rows="2"
            placeholder="Write a reply"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />
          {enquiry.type === "visit" ? (
            <div className="card-actions">
              <button className="btn-success" onClick={() => send("accepted")}>
                Accept visit
              </button>
              <button className="btn-danger" onClick={() => send("declined")}>
                Decline visit
              </button>
            </div>
          ) : (
            <div className="card-actions">
              <button onClick={() => send("replied")}>Send Reply</button>
            </div>
          )}
        </div>
      )}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default OwnerEnquiryCard;
